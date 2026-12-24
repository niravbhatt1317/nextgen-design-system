/* The task bodies of the Side Drawer stories - a form, the attribute drawer's settings form, the
 * Add department choice form, a stepper, a list with pages and a typed decision - each with the
 * footer that follows it. Built from library parts; story material, not library code. The two
 * forms the console has (the attribute drawer, Add department) keep their own words; the rest is
 * placeholder text. */
import { useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ActionCard } from '../../ActionCard';
import { Badge } from '../../Badge';
import { Button } from '../../Button';
import { Checkbox } from '../../Checkbox';
import { CodeWell } from '../../CodeWell';
import { Form, useForm } from '../../Form';
import { Icon } from '../../Icon';
import { IconTile } from '../../IconTile';
import { Input } from '../../Input';
import { Select } from '../../Select';
import { SelectableCard, SelectableCardGroup } from '../../SelectableCard';
import { Stepper } from '../../Stepper';
import { MotadataSwitch } from '../../Switch';
import { Textarea } from '../../Textarea';
import { SheetBand, SheetBody, SheetFooter, SheetFrameContext } from '../Sheet';
import { SheetIdentity, SheetSection } from '../SheetParts';
import type { SheetInset } from '../Sheet.types';
import { DUMMY, List, RECORDS, Row } from './record';
import type { StageApi } from './stage';

/* ── shared ───────────────────────────────────────────────────────────────────────────────── */

/** Leaving with a draft asks first. */
const leave = (stage: StageApi, dirty: boolean, text?: string): void => {
  if (!dirty) {
    stage.close();
    return;
  }
  stage.confirm({
    title: 'Discard unsaved changes?',
    text: text ?? 'What you changed here is not saved yet.',
    confirmLabel: 'Discard',
    tone: 'destructive',
    onConfirm: stage.close,
  });
};

/** The drawer's own "can this close?" while this body is showing. */
const useCloseGuard = (stage: StageApi, dirty: boolean): void => {
  useEffect(() => {
    stage.setGuard(() => !dirty);
    return () => {
      stage.setGuard(null);
    };
  }, [stage, dirty]);
};

/** Two short fields side by side - one column in the 480 drawer. */
const TwoCols = ({ children }: { children: ReactNode }) => {
  const { size } = useContext(SheetFrameContext);
  return (
    <div
      className={
        size === 'sm' ? 'mdt-grid mdt-gap-space-400' : 'mdt-grid mdt-grid-cols-2 mdt-gap-space-400'
      }
    >
      {children}
    </div>
  );
};

const FormBlock = ({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: string;
  children: ReactNode;
}) => (
  <div className="mdt-flex mdt-flex-col mdt-gap-space-400">
    <h4 className="mdt-flex mdt-items-center mdt-gap-space-200 mdt-text-size-body-large mdt-font-semibold mdt-leading-500 mdt-text-foreground">
      {title}
      {badge !== undefined && (
        <Badge size="sm" tone="warning">
          {badge}
        </Badge>
      )}
    </h4>
    {children}
  </div>
);

export const Cancel = ({ onClick }: { onClick: () => void }) => (
  <Button variant="ghost" onClick={onClick}>
    Cancel
  </Button>
);

interface BodyProps {
  stage: StageApi;
  /** What scrolls away above the content: banners, the identity. */
  lead?: ReactNode;
}

/* ── 6 · the form ─────────────────────────────────────────────────────────────────────────── */

export const FormBody = ({ stage, lead }: BodyProps) => {
  const form = useForm({
    initialValues: {
      f1: DUMMY,
      f2: DUMMY,
      f3: DUMMY,
      f4: DUMMY,
      f5: DUMMY,
      f6: DUMMY,
      f7: DUMMY,
      notes: `${DUMMY}. ${DUMMY}.`,
    },
    rules: { f1: { required: 'Enter a value' } },
    onSubmit: () => {
      stage.toast('Saved');
      stage.close();
    },
  });
  useCloseGuard(stage, form.dirty);
  return (
    <>
      <SheetBody lead={lead}>
        <Form id="edit-record" onSubmit={form.handleSubmit}>
          <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
            <FormBlock title="Section 1">
              <Input label="Field 1" {...form.field('f1')} />
              <Input label="Locked field" locked readOnly value={DUMMY} helperText={DUMMY} />
              <TwoCols>
                <Input label="Field 2" {...form.field('f2')} />
                <Input label="Field 3" {...form.field('f3')} />
              </TwoCols>
            </FormBlock>
            <FormBlock title="Section 2" badge="Badge">
              <TwoCols>
                <Input label="Field 4" {...form.field('f4')} />
                <Input label="Field 5" {...form.field('f5')} />
                <Input label="Field 6" {...form.field('f6')} />
                <Input label="Field 7" {...form.field('f7')} />
              </TwoCols>
            </FormBlock>
            <FormBlock title="Tags">
              <div className="mdt-flex mdt-flex-wrap mdt-gap-space-150">
                <Badge size="sm" shape="square">
                  Tag 1
                </Badge>
                <Badge size="sm" shape="square">
                  Tag 2
                </Badge>
              </div>
            </FormBlock>
            <FormBlock title="Notes">
              <Textarea aria-label="Notes" rows={3} {...form.field('notes')} />
            </FormBlock>
          </div>
        </Form>
      </SheetBody>
      <SheetFooter
        start={
          <Cancel
            onClick={() => {
              leave(stage, form.dirty);
            }}
          />
        }
      >
        <Button
          type="submit"
          form="edit-record"
          disabled={!form.canSubmit}
          loading={form.submitting}
        >
          Save changes
        </Button>
      </SheetFooter>
    </>
  );
};

/* ── 8 · the settings form (the attribute drawer) ─────────────────────────────────────────── */

/** One outline card of switch rows; what a switch opens sits under its row. */
const SwitchCard = ({ children }: { children: ReactNode }) => (
  <div className="mdt-divide-y mdt-divide-border mdt-rounded-lg mdt-border mdt-border-border">
    {children}
  </div>
);

const SwitchRow = ({
  title,
  line,
  on,
  onChange,
  children,
}: {
  title: string;
  line: string;
  on: boolean;
  onChange: (on: boolean) => void;
  children?: ReactNode;
}) => (
  <div className="mdt-px-space-400 mdt-py-space-300">
    <div className="mdt-flex mdt-items-center mdt-gap-space-300">
      <div className="mdt-min-w-0 mdt-flex-1">
        <div className="mdt-text-size-body-large mdt-font-medium mdt-leading-500 mdt-text-foreground">
          {title}
        </div>
        <div className="mdt-text-size-body mdt-leading-500 mdt-text-faint">{line}</div>
      </div>
      <MotadataSwitch size="sm" aria-label={title} checked={on} onCheckedChange={onChange} />
    </div>
    {on && children !== undefined && <div className="mdt-mt-space-300">{children}</div>}
  </div>
);

/** Required stands apart on the sunk strip. */
const SunkRow = ({
  title,
  line,
  on,
  onChange,
}: {
  title: string;
  line: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) => (
  <div className="mdt-flex mdt-items-center mdt-gap-space-300 mdt-rounded-lg mdt-bg-secondary mdt-px-space-400 mdt-py-space-300">
    <div className="mdt-min-w-0 mdt-flex-1">
      <div className="mdt-text-size-body-large mdt-font-medium mdt-leading-500 mdt-text-foreground">
        {title}
      </div>
      <div className="mdt-text-size-body mdt-leading-500 mdt-text-faint">{line}</div>
    </div>
    <MotadataSwitch size="sm" aria-label={title} checked={on} onCheckedChange={onChange} />
  </div>
);

const CheckRow = ({
  id,
  title,
  line,
  on,
  onChange,
  locked = false,
  why,
  children,
}: {
  id: string;
  title: string;
  line: string;
  on: boolean;
  onChange?: (on: boolean) => void;
  locked?: boolean;
  why?: string;
  children?: ReactNode;
}) => (
  <div className="mdt-px-space-400 mdt-py-space-300" title={why}>
    <div className="mdt-flex mdt-items-start mdt-gap-space-300">
      <Checkbox
        id={id}
        checked={on}
        disabled={locked}
        onCheckedChange={(next) => onChange?.(next === true)}
        className="mdt-mt-space-050"
      />
      <label htmlFor={id} className="mdt-min-w-0 mdt-flex-1">
        <div className="mdt-text-size-body-large mdt-font-medium mdt-leading-500 mdt-text-foreground">
          {title}
        </div>
        <div className="mdt-text-size-body mdt-leading-500 mdt-text-faint">{line}</div>
      </label>
    </div>
    {children}
  </div>
);

/* the Visibility and Applies to block runs edge to edge: it undoes the frame's inset and puts it back */
const BLEED: Record<SheetInset, string> = {
  16: '-mdt-mx-space-400 mdt-px-space-400',
  20: '-mdt-mx-space-500 mdt-px-space-500',
  24: '-mdt-mx-space-600 mdt-px-space-600',
};
const Bleed = ({ children }: { children: ReactNode }) => {
  const { inset } = useContext(SheetFrameContext);
  return (
    <div
      className={`mdt-mt-space-600 mdt-flex mdt-flex-col mdt-gap-space-300 mdt-bg-secondary mdt-py-space-500 ${BLEED[inset]}`}
    >
      {children}
    </div>
  );
};

const Label13 = ({ children }: { children: ReactNode }) => (
  <div className="mdt-text-size-body mdt-font-medium mdt-leading-500 mdt-text-foreground">
    {children}
  </div>
);

const OptionsField = ({
  options,
  onChange,
}: {
  options: string[];
  onChange: (next: string[]) => void;
}) => {
  const [draft, setDraft] = useState('');
  const add = (): void => {
    const next = draft.trim();
    if (next && !options.includes(next)) onChange([...options, next]);
    setDraft('');
  };
  return (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-200">
      <div className="mdt-flex mdt-items-end mdt-gap-space-200">
        <Input
          label="Options *"
          wrapperClassName="mdt-flex-1"
          placeholder="Add an option and press Add"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
        />
        <Button variant="outline" onClick={add}>
          Add
        </Button>
      </div>
      <div className="mdt-divide-y mdt-divide-border mdt-rounded-lg mdt-border mdt-border-border">
        {options.map((option) => (
          <div
            key={option}
            className="mdt-flex mdt-items-center mdt-gap-space-200 mdt-px-space-400 mdt-py-space-200 mdt-text-size-body-large"
          >
            <span className="mdt-flex-1">{option}</span>
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              ariaLabel={`Remove ${option}`}
              leftIcon={<Icon name="x" />}
              onClick={() => {
                onChange(options.filter((o) => o !== option));
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

const DefaultValue = ({ type, options }: { type: string; options: string[] }) => {
  if (type === 'Dropdown' || type === 'Multi-select') {
    return (
      <Select
        aria-label="Default value"
        placeholder={options.length ? 'Select a default option' : 'Add options first'}
        options={options.map((o) => ({ value: o, label: o }))}
      />
    );
  }
  if (type === 'Number' || type === 'Decimal') {
    return (
      <Input
        type="number"
        aria-label="Default value"
        placeholder={type === 'Number' ? 'e.g. 0' : 'e.g. 0.00'}
      />
    );
  }
  if (type === 'Date' || type === 'Date & time') {
    return (
      <Input
        aria-label="Default value"
        placeholder={type === 'Date' ? 'Pick a date' : 'Pick a date and time'}
        startAdornment={<Icon name="calendar" size="sm" aria-hidden />}
      />
    );
  }
  if (type === 'Yes / No') {
    return (
      <Select
        aria-label="Default value"
        placeholder="Select Yes or No"
        options={[
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
        ]}
      />
    );
  }
  return (
    <Input
      aria-label="Default value"
      placeholder={type === 'URL' ? 'https://…' : 'e.g. Unassigned'}
    />
  );
};

/**
 * The attribute drawer (User attributes and Organization attributes, one drawer): the title is
 * the type; Field name; Options for a Dropdown or Multi-select; one outline card of switches,
 * each opening its own field; Required apart on the sunk strip; a Value section with the limit
 * for the type; Visibility and Applies to, edge to edge.
 */
export const AttributeBody = ({ type, stage, lead }: BodyProps & { type: string }) => {
  const [name, setName] = useState('');
  const [options, setOptions] = useState(['Gold', 'Silver']);
  const [desc, setDesc] = useState(false);
  const [placeholder, setPlaceholder] = useState(false);
  const [def, setDef] = useState(false);
  const [required, setRequired] = useState(false);
  const [limit, setLimit] = useState(false);
  const [clientSees, setClientSees] = useState(false);
  const [clientEdits, setClientEdits] = useState(false);
  const [scope, setScope] = useState('all');

  const sel = type === 'Dropdown' || type === 'Multi-select';
  const num = type === 'Number' || type === 'Decimal';
  const txt = type === 'Text' || type === 'Text Area';
  const clean = name.trim();
  const dup = clean.toLowerCase() === 'region';
  const dirty = clean !== '' || desc || placeholder || def || required;
  useCloseGuard(stage, dirty);
  const canCreate = clean !== '' && !dup && (!sel || options.length > 0);

  return (
    <>
      <SheetBody lead={lead}>
        <div className="mdt-flex mdt-flex-col mdt-gap-space-500">
          <Input
            label="Field name *"
            placeholder="e.g. Renewal date, Account manager, Region"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            {...(dup ? { error: 'Another attribute already exists with this label.' } : {})}
          />
          {sel && <OptionsField options={options} onChange={setOptions} />}
          <SwitchCard>
            <SwitchRow
              title="Description"
              line="Shown under the field when someone fills it in."
              on={desc}
              onChange={setDesc}
            >
              <Input
                aria-label="Description text"
                placeholder="e.g. The contract's next renewal, from the MSA"
              />
            </SwitchRow>
            <SwitchRow
              title="Custom placeholder"
              line="The hint inside the empty field."
              on={placeholder}
              onChange={setPlaceholder}
            >
              <Input aria-label="Placeholder text" placeholder="e.g. Enter the renewal date" />
            </SwitchRow>
            <SwitchRow
              title="Default value"
              line="Pre-filled when a value is first set; editable per organization."
              on={def}
              onChange={setDef}
            >
              <DefaultValue type={type} options={options} />
            </SwitchRow>
          </SwitchCard>
          <SunkRow
            title="Required"
            line="Every organization must hold a value."
            on={required}
            onChange={setRequired}
          />
          {(num || txt) && (
            <div className="mdt-flex mdt-flex-col mdt-gap-space-300">
              <Label13>Value</Label13>
              <SwitchCard>
                {num ? (
                  <SwitchRow
                    title="Number limit"
                    line="The lowest and highest value allowed."
                    on={limit}
                    onChange={setLimit}
                  >
                    <div className="mdt-grid mdt-grid-cols-2 mdt-gap-space-300">
                      <Input type="number" aria-label="Minimum" placeholder="Minimum" />
                      <Input type="number" aria-label="Maximum" placeholder="Maximum" />
                    </div>
                  </SwitchRow>
                ) : (
                  <SwitchRow
                    title="Character limit"
                    line="The most characters a value can have."
                    on={limit}
                    onChange={setLimit}
                  >
                    <Input type="number" aria-label="Most characters" placeholder="e.g. 64" />
                  </SwitchRow>
                )}
              </SwitchCard>
            </div>
          )}
        </div>
        <Bleed>
          <Label13>Visibility</Label13>
          <div className="mdt-divide-y mdt-divide-border mdt-rounded-lg mdt-border mdt-border-border mdt-bg-background">
            <CheckRow
              id="vis-msp"
              title="MSP"
              line="The MSP owns the attribute and always sees it."
              on
              locked
              why="The MSP owns the attribute, so it always sees it"
            />
            <CheckRow
              id="vis-client"
              title="Client operators"
              line="They see it on their own organization."
              on={clientSees}
              onChange={(on) => {
                setClientSees(on);
                if (!on) setClientEdits(false);
              }}
            >
              {clientSees && (
                <div className="mdt-ml-space-700 mdt-mt-space-300 mdt-flex mdt-items-center mdt-justify-between mdt-rounded-md mdt-bg-secondary mdt-px-space-300 mdt-py-space-200 mdt-text-size-body-large">
                  <span>Can edit</span>
                  <MotadataSwitch
                    size="sm"
                    aria-label="Can edit"
                    checked={clientEdits}
                    onCheckedChange={setClientEdits}
                  />
                </div>
              )}
            </CheckRow>
          </div>
          <hr className="mdt-my-space-100 mdt-border-border" />
          <Label13>Applies to</Label13>
          <SelectableCardGroup
            type="radio"
            value={scope}
            onValueChange={setScope}
            aria-label="Applies to"
          >
            <SelectableCard
              value="all"
              icon={<Icon name="layers" />}
              title="All client organizations"
              description="3 today · future ones inherit it at onboarding."
            />
            <SelectableCard
              value="specific"
              icon={<Icon name="building" />}
              title="Specific organizations"
              description="Only the organizations you pick."
            />
          </SelectableCardGroup>
          {scope === 'specific' && (
            <Select
              aria-label="Organizations"
              mode="multiple"
              placeholder="Select organizations"
              options={['Organization 1', 'Organization 2', 'Organization 3'].map((o) => ({
                value: o,
                label: o,
              }))}
            />
          )}
        </Bleed>
      </SheetBody>
      <SheetFooter
        start={
          <Cancel
            onClick={() => {
              leave(stage, dirty);
            }}
          />
        }
      >
        <Button
          disabled={!canCreate}
          onClick={() => {
            stage.toast(`${type} attribute “${clean}” created`);
            stage.close();
          }}
        >
          Create attribute
        </Button>
      </SheetFooter>
    </>
  );
};

/* ── 9 · the choice form (Add department) ─────────────────────────────────────────────────── */

export const ChoiceBody = ({ stage, lead }: BodyProps) => {
  const [place, setPlace] = useState('top');
  const [name, setName] = useState('');
  const clean = name.trim();
  const dup = clean.toLowerCase() === 'engineering';
  useCloseGuard(stage, clean !== '');
  return (
    <>
      <SheetBody lead={lead}>
        <h3 className="mdt-mb-space-300 mdt-text-size-heading-small mdt-font-semibold mdt-leading-600 mdt-text-foreground">
          Where should this department live?
        </h3>
        <SelectableCardGroup
          type="radio"
          value={place}
          onValueChange={setPlace}
          aria-label="Where should this department live?"
        >
          <SelectableCard
            value="top"
            title="Top-level department"
            description="Creates the department at the organization level."
          />
          <SelectableCard
            value="under"
            title="Under a department"
            description="Adds the department inside an existing department."
          />
        </SelectableCardGroup>
        <div className="mdt-mt-space-500 mdt-flex mdt-flex-col mdt-gap-space-500">
          {place === 'top' ? (
            <p className="mdt-flex mdt-gap-space-300 mdt-text-size-body mdt-leading-500">
              <span className="mdt-text-neutral-90">Location</span>
              <span>Organization level · no parent department</span>
            </p>
          ) : (
            <Select
              label="Parent department *"
              placeholder="Select a parent department"
              options={['Department 1', 'Department 1 › Department 2', 'Department 3'].map((o) => ({
                value: o,
                label: o,
              }))}
            />
          )}
          <Input
            label="Department name *"
            placeholder="e.g. Customer Support"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            helperText="Unique within this organization."
            {...(dup ? { error: 'A department with this name already exists.' } : {})}
          />
          <Textarea label="Description" placeholder="What this team does. Optional." rows={3} />
        </div>
      </SheetBody>
      <SheetFooter
        start={
          <Cancel
            onClick={() => {
              leave(stage, clean !== '');
            }}
          />
        }
      >
        <Button
          disabled={clean === '' || dup}
          onClick={() => {
            stage.toast(`${clean} added`);
            stage.close();
          }}
        >
          Add department
        </Button>
      </SheetFooter>
    </>
  );
};

/* ── 7 · the stepper ──────────────────────────────────────────────────────────────────────── */

const STEPS = [{ label: 'Step 1' }, { label: 'Step 2' }, { label: 'Step 3' }];
const OPTIONS = Array.from({ length: 8 }, (_, i) => `Option ${String(i + 1)}`);
const LAST_STEP = 2;

const OptionStep = ({ option, onPick }: { option: string; onPick: (o: string) => void }) => {
  const [q, setQ] = useState('');
  const hits = OPTIONS.filter((o) => o.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="mdt-mb-space-300 mdt-flex mdt-items-center mdt-justify-between mdt-gap-space-200">
        <h3 className="mdt-text-size-body-large mdt-font-semibold mdt-leading-500">
          Choose an option
        </h3>
        <Button variant="outline" size="sm" leftIcon={<Icon name="plus" />}>
          Create option
        </Button>
      </div>
      <Input
        type="search"
        aria-label="Search options"
        placeholder="Search options"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
        }}
        onClear={() => {
          setQ('');
        }}
        startAdornment={<Icon name="search" size="sm" aria-hidden />}
      />
      <SelectableCardGroup
        type="radio"
        className="mdt-mt-space-300"
        value={option}
        onValueChange={onPick}
        aria-label="Options"
      >
        {hits.map((o) => (
          <SelectableCard
            key={o}
            value={o}
            icon={<Icon name="layers" />}
            title={o}
            description={DUMMY}
          />
        ))}
      </SelectableCardGroup>
    </>
  );
};

export const StepperBody = ({ stage, lead }: BodyProps) => {
  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [option, setOption] = useState('');
  const [way, setWay] = useState('');
  const [generated, setGenerated] = useState(false);
  const started = reached > 0 || option !== '';
  useCloseGuard(stage, started);
  const go = (i: number): void => {
    setStep(i);
    setReached((r) => Math.max(r, i));
  };
  const valid = step === 0 ? option !== '' : step === 1 ? way !== '' : generated;
  return (
    <>
      <SheetBand>
        <div className="mdt-py-space-300">
          <Stepper
            layout="underline"
            current={step}
            reached={reached}
            steps={STEPS}
            aria-label="Steps"
            onStepSelect={go}
          />
        </div>
      </SheetBand>
      <SheetBody lead={lead}>
        {step === 0 && <OptionStep option={option} onPick={setOption} />}
        {step === 1 && (
          <SheetSection title="Choose a way" hint={`${option} · ${DUMMY}`}>
            <SelectableCardGroup
              type="radio"
              columns={2}
              value={way}
              onValueChange={setWay}
              aria-label="Choose a way"
            >
              <SelectableCard value="a" title="Option A" description={DUMMY} />
              <SelectableCard value="b" title="Option B" description={DUMMY} />
            </SelectableCardGroup>
          </SheetSection>
        )}
        {step === LAST_STEP && (
          <SheetSection title="Result">
            {generated ? (
              <>
                <CodeWell copyable value={DUMMY}>
                  {DUMMY}
                </CodeWell>
                <p className="mdt-text-size-body mdt-leading-500 mdt-text-faint">{DUMMY}</p>
              </>
            ) : (
              <ActionCard
                variant="add"
                icon={<Icon name="terminal" />}
                title="Generate"
                description={DUMMY}
                onClick={() => {
                  setGenerated(true);
                }}
              />
            )}
          </SheetSection>
        )}
      </SheetBody>
      <SheetFooter
        start={
          <Cancel
            onClick={() => {
              leave(stage, started, 'The task is not finished yet.');
            }}
          />
        }
      >
        {step > 0 && (
          <Button
            variant="outline"
            onClick={() => {
              go(step - 1);
            }}
          >
            Back
          </Button>
        )}
        {step < LAST_STEP ? (
          <Button
            disabled={!valid}
            onClick={() => {
              go(step + 1);
            }}
          >
            Next
          </Button>
        ) : (
          <Button
            disabled={!generated}
            onClick={() => {
              stage.toast('Finished');
              stage.close();
            }}
          >
            Finish
          </Button>
        )}
      </SheetFooter>
    </>
  );
};

/* ── the list with pages ──────────────────────────────────────────────────────────────────── */

export const ROWS = ['Row 1', 'Row 2', 'Row 3', 'Row 4'] as const;
const ROW_TONES = ['amber', 'rose', 'amber', 'amber'] as const;
const ROW_ICONS = ['alert-triangle', 'x-circle', 'clock', 'layers'] as const;

export const ListBody = ({
  lead,
  onOpenRow,
}: {
  lead?: ReactNode;
  onOpenRow: (row: string) => void;
}) => (
  <SheetBody lead={lead}>
    <p className="mdt-mb-space-350 mdt-text-size-body mdt-leading-500 mdt-text-faint">
      4 rows · {DUMMY}
    </p>
    <List>
      {ROWS.map((row, i) => (
        <Row
          key={row}
          icon={ROW_ICONS[i] ?? 'layers'}
          tone={ROW_TONES[i] ?? 'amber'}
          title={row}
          onClick={() => {
            onOpenRow(row);
          }}
        />
      ))}
    </List>
    <SheetSection className="mdt-mt-space-500" title="Section 2">
      <List>
        {[5, 6, 7, 8].map((n) => (
          <Row key={n} icon="check" tone="green" title={`Row ${String(n)}`} />
        ))}
      </List>
    </SheetSection>
  </SheetBody>
);

/* ── 1 · the typed decision ───────────────────────────────────────────────────────────────── */

const WORD = 'DELETE';

export const DecisionBody = ({
  name = RECORDS[0],
  stage,
  lead,
  onCancel,
}: BodyProps & { name?: string; onCancel: () => void }) => {
  const [typed, setTyped] = useState('');
  const ok = typed.trim().toUpperCase() === WORD;
  return (
    <>
      <SheetBody lead={lead}>
        <SheetIdentity
          mark={<IconTile icon={<Icon name="layers" />} tone="blue" size="lg" />}
          name={name}
          lines={[[DUMMY, DUMMY, DUMMY]]}
        />
        <SheetSection className="mdt-mt-space-500" title="What happens">
          <ul className="mdt-m-space-0 mdt-flex mdt-list-none mdt-flex-col mdt-gap-space-200 mdt-p-space-0 mdt-text-size-body-large mdt-leading-500">
            {[1, 2, 3].map((n) => (
              <li key={n} className="mdt-flex mdt-gap-space-250">
                <Icon
                  name="x-circle"
                  size="sm"
                  aria-hidden
                  className="mdt-mt-space-050 mdt-shrink-0 mdt-text-[hsl(var(--mdt-feedback-danger-icon))]"
                />
                <span>
                  Consequence {n}: {DUMMY}.
                </span>
              </li>
            ))}
          </ul>
        </SheetSection>
        <SheetSection title="Confirm">
          <Input
            label={`Type ${WORD} to enable the verb`}
            placeholder={WORD}
            autoComplete="off"
            value={typed}
            onChange={(e) => {
              setTyped(e.target.value);
            }}
          />
        </SheetSection>
      </SheetBody>
      <SheetFooter start={<Cancel onClick={onCancel} />}>
        <Button
          variant="destructive"
          disabled={!ok}
          onClick={() => {
            stage.toast(`${name} deleted`);
            stage.close();
          }}
        >
          Delete record
        </Button>
      </SheetFooter>
    </>
  );
};
