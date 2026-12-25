import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType } from 'react';
import { Button } from '../Button';
import { SheetFooter, SheetTitle } from './Sheet';
import { Strip } from './stories/strip';

/* Section 4 of the Side Drawer spec: the footer appears only when the drawer is a task. The docs
 * page shows each kind as the footer alone, at 560, drawn by the real SheetFooter; those stories
 * are hidden from the sidebar (`!dev`). «All kinds» is the one entry beside Docs - it stacks the
 * same four for a single visual check and stays off the docs page (`!autodocs`). Storybook folds
 * a component with Docs alone into one docs leaf; the second entry keeps Footer a component. */

const meta: Meta = {
  title: 'New Components/Side Drawer/Footer',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'The footer (`SheetFooter`) appears only when the drawer is a task - a form, a stepper, a decision, a review.',
          'The escape or a status line stays on the left (`start`), so the verbs on the right are always the ones that',
          'change something. A verb never appears in both the header section and the footer. Records have no footer.',
          'Each kind is shown below as the footer alone: 16 above and below the verbs, a hairline above. «All kinds»',
          'beside this page stacks the four in one canvas.',
          '',
          '- **Form** - Cancel left; Save right, disabled until a field changes.',
          '- **Stepper** - Cancel left; Back and Next (or Finish) right.',
          '- **Decision** - the destructive verb waits for the typed word.',
          '- **Review** - a status line on the left, two verbs on the right. The line is a status word, text only:',
          '  12/500 in neutral-90, the ink Cancel wears in the same slot - never a pill, never the muted grey.',
        ].join('\n'),
      },
    },
  },
};
export default meta;
type Story = StoryObj;

/** The drawer's title, for the reader only - the strip shows the footer alone. */
const Named = ({ name }: { name: string }) => (
  <SheetTitle className="mdt-sr-only">{name}</SheetTitle>
);

const FormFooter = () => (
  <>
    <Named name="Form" />
    <SheetFooter start={<Button variant="ghost">Cancel</Button>}>
      <Button>Save changes</Button>
    </SheetFooter>
  </>
);

const StepperFooter = () => (
  <>
    <Named name="Stepper" />
    <SheetFooter start={<Button variant="ghost">Cancel</Button>}>
      <Button variant="outline">Back</Button>
      <Button>Next</Button>
    </SheetFooter>
  </>
);

const DecisionFooter = () => (
  <>
    <Named name="Decision" />
    <SheetFooter start={<Button variant="ghost">Cancel</Button>}>
      <Button variant="destructive">Delete record</Button>
    </SheetFooter>
  </>
);

const ReviewFooter = () => (
  <>
    <Named name="Review" />
    <SheetFooter
      start={
        /* a status word, text only: the console's 12/500 on a 16 line in neutral-90 (#516281) -
         * its «Awaiting approval» beside a module's switch - the ink Cancel wears in this slot */
        <span
          data-slot="footer-status"
          className="mdt-text-size-body-small mdt-font-medium mdt-leading-400 mdt-text-neutral-90"
        >
          Awaiting approval · you are 1 of 2
        </span>
      }
    >
      <Button variant="outline">Reject</Button>
      <Button>Approve</Button>
    </SheetFooter>
  </>
);

/** Cancel left, Save right - disabled until a field changes. */
export const Form: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-footer">
      <FormFooter />
    </Strip>
  ),
};

/** Cancel left; Back and Next (or Finish) right. */
export const Stepper: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-footer">
      <StepperFooter />
    </Strip>
  ),
};

/** The destructive verb waits for the typed word. */
export const Decision: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-footer">
      <DecisionFooter />
    </Strip>
  ),
};

/** A status line on the left, two verbs on the right. */
export const Review: Story = {
  tags: ['!dev'],
  render: () => (
    <Strip part="sheet-footer">
      <ReviewFooter />
    </Strip>
  ),
};

const KINDS: readonly { name: string; Kind: ComponentType }[] = [
  { name: 'Form', Kind: FormFooter },
  { name: 'Stepper', Kind: StepperFooter },
  { name: 'Decision', Kind: DecisionFooter },
  { name: 'Review', Kind: ReviewFooter },
];

/** The four footers stacked, each the footer alone at 560. */
export const AllKinds: Story = {
  name: 'All kinds',
  tags: ['!autodocs'],
  render: () => (
    <div className="mdt-flex mdt-flex-col mdt-gap-space-600">
      {KINDS.map(({ name, Kind }) => (
        <section key={name} data-kind={name}>
          <p className="mdt-mb-space-200 mdt-text-size-body mdt-leading-500 mdt-text-neutral-90">
            {name}
          </p>
          <Strip part="sheet-footer">
            <Kind />
          </Strip>
        </section>
      ))}
    </div>
  ),
};
