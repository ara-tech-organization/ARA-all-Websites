<?php
// Receives the website contact form and emails it to the ARA team.
declare(strict_types=1);

const MAIL_TO = 'aradiscovertechnologies@gmail.com';
// Must be an address on the domain this file is hosted on, or Gmail may mark the mail as spam.
const MAIL_FROM = 'no-reply@discovertechnologies.co';
const ALLOWED_ORIGINS = [
    'https://arachatpilot.com',
    'https://www.arachatpilot.com',
    'https://ara-tech-organization.github.io',
    'http://localhost:5174',
];
const MAX_PER_HOUR = 5; // per visitor IP

// name => [label, max length, required]
const FIELDS = [
    'name'     => ['Name', 100, true],
    'email'    => ['Email', 150, true],
    'phone'    => ['Phone Number', 30, true],
    'business' => ['Business Name', 150, true],
    'volume'   => ['Monthly WhatsApp Message Volume', 100, false],
    'message'  => ['Message', 5000, true],
];

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
header('Vary: Origin');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ALLOWED_ORIGINS, true)) {
    header("Access-Control-Allow-Origin: $origin");
}

function respond(int $status, bool $ok, string $error = ''): void
{
    http_response_code($status);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

/** Counts this visitor's attempts in the last hour; true once they are over the limit. */
function over_limit(): bool
{
    $file = sys_get_temp_dir() . '/ara_contact_' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        return false; // never block real enquiries because the temp folder is unavailable
    }
    flock($handle, LOCK_EX);
    $times = json_decode((string) stream_get_contents($handle), true) ?: [];
    $times = array_values(array_filter($times, fn ($t) => $t > time() - 3600));
    $over = count($times) >= MAX_PER_HOUR;
    if (!$over) {
        $times[] = time();
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode($times));
    }
    fclose($handle);
    return $over;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

// Hidden field people never see. Bots fill it in, so pretend it worked and send nothing.
if (!empty($_POST['website'])) {
    respond(200, true);
}

$data = [];
foreach (FIELDS as $key => [$label, $max, $required]) {
    $value = $_POST[$key] ?? '';
    $value = is_string($value) ? trim($value) : '';
    if ($key !== 'message') {
        // Single line only: line breaks here could inject extra email headers.
        $value = trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
    }
    if ($required && $value === '') {
        respond(422, false, "$label is required.");
    }
    if (strlen($value) > $max * 4 || preg_match_all('/./su', $value) > $max) {
        respond(422, false, "$label is too long.");
    }
    $data[$key] = $value;
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    respond(422, false, 'Please enter a valid email address.');
}

if (over_limit()) {
    respond(429, false, 'Too many messages. Please try again later.');
}

$lines = ['New enquiry from the ARA ChatPilot website', ''];
foreach (FIELDS as $key => [$label]) {
    if ($key !== 'message' && $data[$key] !== '') {
        $lines[] = "$label: {$data[$key]}";
    }
}
array_push($lines, '', 'Message:', $data['message']);
$body = chunk_split(base64_encode(implode("\r\n", $lines)));

$sent = mail(MAIL_TO, 'New website enquiry - ARA ChatPilot', $body, [
    'From' => 'ARA ChatPilot Website <' . MAIL_FROM . '>',
    'Reply-To' => $data['email'],
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'base64',
]);

$sent ? respond(200, true) : respond(500, false, 'Your message could not be sent. Please try again.');
