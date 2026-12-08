import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export function NicheDropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const menu = useRef(null);
  const menuId = useId();
  const entries = [{ value: 'all', label: 'Todos os nichos' }, ...options.map((option) => ({ value: option, label: option }))];
  const label = entries.find((entry) => entry.value === value)?.label ?? entries[0].label;

  useEffect(() => {
    if (open) menu.current?.querySelector('[aria-checked="true"]')?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  const onMenuKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;

    event.preventDefault();
    const items = [...menu.current.querySelectorAll('[role="menuitemradio"]')];
    const index = items.indexOf(event.target);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    const next = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
      : (index + step + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div className="catalog-niche" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        type="button"
        ref={trigger}
        className="catalog-niche-trigger"
        aria-label={'Nicho: ' + label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span>{label}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        <div id={menuId} ref={menu} className="catalog-niche-menu" role="menu" aria-label="Nichos" onKeyDown={onMenuKeyDown}>
          {entries.map((entry) => (
            <button
              key={entry.value}
              type="button"
              role="menuitemradio"
              aria-checked={entry.value === value}
              tabIndex={-1}
              onClick={() => {
                onChange(entry.value);
                close();
              }}
            >
              <span>{entry.label}</span>
              {entry.value === value && <Check size={15} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
