import { useEffect, useRef, useState } from 'react'
import './CustomSelect.css'

function CustomSelect({ id, label, value, onChange, options, placeholder = 'Select an option', required = false, invalid = false }) {
  const [open, setOpen] = useState(false)
  const [highlighted, setHighlighted] = useState(-1)
  const wrapperRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    function handleClickOutside(event) {
      if (!wrapperRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  useEffect(() => {
    if (open) {
      setHighlighted(Math.max(options.indexOf(value), 0))
    }
  }, [open, options, value])

  useEffect(() => {
    if (open && highlighted >= 0) {
      listRef.current?.children[highlighted]?.scrollIntoView({ block: 'nearest' })
    }
  }, [open, highlighted])

  const selectOption = (option) => {
    onChange(option)
    setOpen(false)
  }

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      setOpen(true)
    }
  }

  const handleListKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setHighlighted((index) => Math.min(index + 1, options.length - 1))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setHighlighted((index) => Math.max(index - 1, 0))
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (highlighted >= 0) selectOption(options[highlighted])
      return
    }
    if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div className="custom-select" ref={wrapperRef}>
      <button
        type="button"
        id={id}
        className={`custom-select__trigger${invalid ? ' is-invalid' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-required={required}
        aria-invalid={invalid}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={`custom-select__value${value ? '' : ' is-placeholder'}`}>
          {value || placeholder}
        </span>
        <svg className={`custom-select__chevron${open ? ' is-open' : ''}`} role="presentation" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
        </svg>
      </button>

      {open && (
        <ul
          className="custom-select__list"
          role="listbox"
          aria-label={label}
          ref={listRef}
          tabIndex={-1}
          onKeyDown={handleListKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option}
              role="option"
              aria-selected={option === value}
              className={`custom-select__option${option === value ? ' is-selected' : ''}${
                index === highlighted ? ' is-highlighted' : ''
              }`}
              onMouseEnter={() => setHighlighted(index)}
              onClick={() => selectOption(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default CustomSelect
