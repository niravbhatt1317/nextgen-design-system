import { vi } from 'vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  describe('Rendering', () => {
    it('renders a basic input', () => {
      render(<Input placeholder="Enter text" />);
      expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      render(<Input className="custom-class" />);
      expect(screen.getByRole('textbox')).toHaveClass('custom-class');
    });

    it('renders with label', () => {
      render(<Input label="Email" />);
      expect(screen.getByLabelText('Email')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(<Input helperText="Enter a valid email" />);
      expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    });

    it('renders with start adornment', () => {
      render(<Input startAdornment={<span data-testid="start-icon">@</span>} />);
      expect(screen.getByTestId('start-icon')).toBeInTheDocument();
    });

    it('renders with end adornment', () => {
      render(<Input endAdornment={<span data-testid="end-icon">x</span>} />);
      expect(screen.getByTestId('end-icon')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    // Renamed 2026-09-22: "applies md size by default" no longer holds. By ruling
    // (Pranjal, 2026-09-17) the field is 32 high with 13-px text, so sm is the
    // default; md and lg stay for the places that ask for them.
    /* THE FORM LADDER (Pranjal, 2026-09-17; the ink 2026-09-27). The console
     * reported it as "a filled value looks like an empty placeholder", which is
     * what these two classes being equal would mean. Asserted as a pair,
     * because the bug is the RELATIONSHIP: a value one weight and one ink away
     * from its own placeholder. */
    it('gives the typed value the reading ink at 500, and holds the placeholder at 400', () => {
      render(<Input placeholder="Enter a name" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('mdt-text-neutral-130', 'mdt-font-medium');
      expect(input).toHaveClass('placeholder:mdt-text-faint', 'placeholder:mdt-font-normal');
      // the value must not wear the placeholder's ink, which is the reported bug
      expect(input).not.toHaveClass('mdt-text-faint');
    });

    it("applies sm size by default (32 high, the ladder's 14)", () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('mdt-h-8');
      expect(input).toHaveClass('mdt-text-size-body-large');
      expect(input).not.toHaveClass('mdt-h-9');
    });

    it('applies sm size', () => {
      render(<Input size="sm" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('mdt-h-8');
      expect(input).toHaveClass('mdt-text-size-body-large');
    });

    it('applies md size when asked', () => {
      render(<Input size="md" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('mdt-h-9');
      expect(input).toHaveClass('mdt-text-size-body-large');
    });

    it('applies lg size', () => {
      render(<Input size="lg" />);
      expect(screen.getByRole('textbox')).toHaveClass('mdt-h-10');
    });
  });

  describe('Error State', () => {
    it('shows error message', () => {
      render(<Input error="This field is required" />);
      expect(screen.getByRole('alert')).toHaveTextContent('This field is required');
    });

    it('applies error styling', () => {
      render(<Input error="Error" />);
      expect(screen.getByRole('textbox')).toHaveClass('mdt-border-destructive');
    });

    it('sets aria-invalid when error is present', () => {
      render(<Input error="Error" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    });

    it('hides helper text when error is shown', () => {
      render(<Input error="Error" helperText="Helper text" />);
      expect(screen.queryByText('Helper text')).not.toBeInTheDocument();
      expect(screen.getByText('Error')).toBeInTheDocument();
    });
  });

  describe('States', () => {
    it('can be disabled', () => {
      render(<Input disabled />);
      expect(screen.getByRole('textbox')).toBeDisabled();
    });

    it('can be read-only', () => {
      render(<Input readOnly />);
      expect(screen.getByRole('textbox')).toHaveAttribute('readonly');
    });

    it('can be required', () => {
      render(<Input required />);
      expect(screen.getByRole('textbox')).toBeRequired();
    });
  });

  describe('Interactions', () => {
    it('allows typing', async () => {
      const user = userEvent.setup();
      render(<Input />);
      const input = screen.getByRole('textbox');

      await user.type(input, 'Hello World');
      expect(input).toHaveValue('Hello World');
    });

    it('calls onChange when typing', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Input onChange={handleChange} />);

      await user.type(screen.getByRole('textbox'), 'a');
      expect(handleChange).toHaveBeenCalled();
    });

    it('can be focused', async () => {
      const user = userEvent.setup();
      render(<Input />);

      await user.tab();
      expect(screen.getByRole('textbox')).toHaveFocus();
    });

    it('does not allow typing when disabled', async () => {
      const user = userEvent.setup();
      render(<Input disabled defaultValue="initial" />);
      const input = screen.getByRole('textbox');

      await user.type(input, 'more text');
      expect(input).toHaveValue('initial');
    });
  });

  describe('Accessibility', () => {
    it('connects label to input via htmlFor', () => {
      render(<Input label="Username" id="username-input" />);
      const input = screen.getByLabelText('Username');
      expect(input).toHaveAttribute('id', 'username-input');
    });

    it('generates unique id when not provided', () => {
      render(<Input label="Username" />);
      const input = screen.getByLabelText('Username');
      expect(input).toHaveAttribute('id');
    });

    it('connects error message via aria-describedby', () => {
      render(<Input error="Error message" id="test-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'test-input-error');
    });

    it('connects helper text via aria-describedby', () => {
      render(<Input helperText="Helper text" id="test-input" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-describedby', 'test-input-helper');
    });
  });

  describe('Input Types', () => {
    it('supports email type', () => {
      render(<Input type="email" />);
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    });

    it('supports password type', () => {
      render(<Input type="password" />);
      // Password inputs don't have textbox role
      expect(document.querySelector('input[type="password"]')).toBeInTheDocument();
    });

    it('supports number type', () => {
      render(<Input type="number" />);
      expect(screen.getByRole('spinbutton')).toHaveAttribute('type', 'number');
    });
  });

  describe('The field as ruled (K-Field-03, 05, 09, 10, 11)', () => {
    it('draws the placeholder in the faint ink, not the neutral ramp', () => {
      render(<Input placeholder="Enter team name" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('placeholder:mdt-text-faint');
      expect(input).not.toHaveClass('placeholder:mdt-text-neutral-70');
    });

    it('sits on neutral-10 in the faint ink when disabled, not dimmed', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:mdt-bg-neutral-10', 'disabled:mdt-text-faint');
      expect(input).not.toHaveClass('disabled:mdt-opacity-50');
    });

    it('adds the asterisk in the danger red after a required label', () => {
      render(<Input label="Team name" required />);
      expect(screen.getByText('*')).toHaveClass('mdt-text-destructive');
      expect(screen.getByLabelText(/Team name/)).toBeRequired();
    });

    it('carries the alert mark before the error message', () => {
      render(<Input error="A team with this name already exists" />);
      const alert = screen.getByRole('alert');
      expect(alert.querySelector('svg')).not.toBeNull();
      expect(alert).toHaveClass('mdt-text-size-body-small', 'mdt-text-destructive');
    });

    it('holds a locked field: disabled, the lock inside, the value stopping 34 short', () => {
      render(<Input label="Email" value="emily.davis@company.com" locked readOnly />);
      const input = screen.getByLabelText('Email');
      expect(input).toBeDisabled();
      expect(input).toHaveClass('mdt-pr-[34px]', 'mdt-text-ellipsis');
      expect(input.parentElement?.querySelector('svg')).not.toBeNull();
    });
  });
});

describe('the placeholder size (2026-10-10)', () => {
  it('keeps a search box placeholder at 13', () => {
    render(<Input placeholder="Search people" />);
    expect(screen.getByPlaceholderText('Search people')).toHaveClass(
      'placeholder:mdt-text-size-body'
    );
  });
  it('leaves a form field with a leading glyph at the field size', () => {
    render(<Input placeholder="contact@company.com" startAdornment={<span>@</span>} />);
    expect(screen.getByPlaceholderText('contact@company.com')).not.toHaveClass(
      'placeholder:mdt-text-size-body'
    );
  });
});

describe('Escape clears (2026-10-11)', () => {
  it('empties a clearable field on Escape, the same as its ✕', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(<Input placeholder="Search users" value="ana" onChange={() => {}} onClear={onClear} />);
    await user.type(screen.getByPlaceholderText('Search users'), '{Escape}');
    expect(onClear).toHaveBeenCalledTimes(1);
  });
  it('leaves Escape alone when there is nothing to clear', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    const onKeyDown = vi.fn();
    render(
      <Input
        placeholder="Search users"
        value=""
        onChange={() => {}}
        onClear={onClear}
        onKeyDown={onKeyDown}
      />
    );
    await user.type(screen.getByPlaceholderText('Search users'), '{Escape}');
    expect(onClear).not.toHaveBeenCalled();
    expect(onKeyDown).toHaveBeenCalled();
  });
});

describe('Escape inside a layer that closes on Escape (2026-10-11)', () => {
  it('clears first and keeps the Escape from the document', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    const heard = vi.fn();
    document.addEventListener('keydown', heard, true);
    render(
      <Input placeholder="Search members" value="ana" onChange={() => {}} onClear={onClear} />
    );
    await user.type(screen.getByPlaceholderText('Search members'), '{Escape}');
    document.removeEventListener('keydown', heard, true);
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(heard).not.toHaveBeenCalled();
  });
});
