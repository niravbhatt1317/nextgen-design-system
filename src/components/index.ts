// Every component this library exports.
//
// ORDER IS ALPHABETICAL, AND THAT IS LOAD-BEARING. Add your component in its
// alphabetical place - do not append to the end.
//
// This file is the one file every new component has to touch, so it is the one
// place two people working in parallel are guaranteed to collide. When the list
// was in append-order, both of us added at the last line and conflicted on
// every single pull request. Alphabetical insertion puts two new components
// hundreds of lines apart, and git merges them without a word.

// AdvancedFilter — the "More filters" panel: rows of key · operator · value that
// stack into AND/OR groups, one level deep. `applyAdvanced` filters a list with
// what it builds; `countConditions` is the number for the door
// (Pranjal, 2026-09-22).
export {
  AdvancedFilter,
  OPERATORS,
  EMPTY_FILTER,
  isGroup,
  isComplete,
  liveItems,
  countConditions,
  matchRow,
  applyAdvanced,
} from './AdvancedFilter';
export type {
  AdvancedFilterProps,
  FilterKey,
  FilterKeyType,
  FilterJoin,
  FilterRow,
  FilterMatch,
  FilterGroup,
  FilterItem,
  FilterValue,
} from './AdvancedFilter';

/* THE SAME FIVE, UNDER THEIR QUALIFIED NAMES (2026-10-09).
 *
 * `OPERATORS`, `isGroup`, `isComplete`, `liveItems` and `matchRow` are general
 * words for a package this size - specific inside AdvancedFilter.tsx, vague at
 * the package root, where `isComplete` could belong to anything. The console
 * imports the qualified forms, and it is right to.
 *
 * Both are exported rather than one renamed: the plain names are what 1.0.0
 * published, and renaming a published export breaks every consumer of it to
 * tidy a name. These are aliases of the same functions - not copies, and not a
 * second way to do the thing. Prefer the qualified name in new code. */
export {
  OPERATORS as ADVANCED_FILTER_OPERATORS,
  isGroup as isFilterGroup,
  isComplete as isFilterComplete,
  liveItems as liveFilterItems,
  matchRow as matchFilterRow,
  /* All / Any (2026-12-09): the match a row starts on, and whether a row shows the field */
  defaultMatch as defaultFilterMatch,
  showsMatch as showsFilterMatch,
} from './AdvancedFilter';

// AiMark - the gradient AI mark. DEPRECATED 2026-09-15: no replacement yet;
// Toast still draws it for its `ai` tone and has to move off it first.
export { AiMark } from './AiMark';
export type { AiMarkProps, AiMarkVariant, AiMarkAppearance, AiMarkSize } from './AiMark';

// Avatar — circle or rounded square, photo or initials. The colour is derived
// from the name, so one person is always one colour.
export { Avatar, AvatarStack, avatarVariants, toneForName, initialsForName } from './Avatar';
export type {
  AvatarProps,
  AvatarOwnProps,
  AvatarStackProps,
  AvatarVariantsType,
  AvatarTone,
  AvatarSize,
  AvatarShape,
  AvatarStatus,
} from './Avatar';

// Badge — the badge ported from the merged console: status pills, sources, counts,
// category chips and the unread marker; never removable (that is TagPill). No stroke;
// small is text or dot only. Replaced the previous Badge (now BadgeOld) 2026-09-04.
export { Badge, badgeVariants } from './Badge';
export type {
  BadgeProps,
  BadgeOwnProps,
  BadgeVariantsType,
  BadgeTone,
  BadgeEmphasis,
  BadgeShape,
  BadgeSize,
  BadgePalette,
} from './Badge';

// BadgeOld — the previous badge. DEPRECATED 2026-09-04: use Badge.
export { BadgeOld, badgeOldVariants } from './BadgeOld';
export type {
  BadgeOldProps,
  BadgeOldOwnProps,
  BadgeOldVariantsType,
  BadgeOldTone,
  BadgeOldEmphasis,
  BadgeOldShape,
  BadgeOldSize,
} from './BadgeOld';

// Banner — a message that sits in the page and stays there. Shares Toast's six
// tones and palette on purpose; shares nothing about how it behaves. If you
// would still need the message after a refresh, it is a Banner.
export { Banner, bannerVariants, useDismissUntilNew } from './Banner';
export type {
  BannerProps,
  BannerOwnProps,
  BannerVariantsType,
  BannerTone,
  BannerPlacement,
  BannerActionPlacement,
  DismissStorage,
  DismissUntilNewOptions,
  DismissUntilNewState,
} from './Banner';

// Breadcrumb — says where you are and offers the way back. Depth, not sequence:
// a journey with steps still ahead is Stepper; doors in any order are Tabs.
// Ported from the console (Pranjal, 2026-09-22).
export { Breadcrumb, breadcrumbVariants } from './Breadcrumb';
export type {
  BreadcrumbProps,
  BreadcrumbOwnProps,
  BreadcrumbItem,
  BreadcrumbVariant,
} from './Breadcrumb';

// Button — the merged console button (2026-09-10): seven variants, three heights,
// one text size, and padding decided by what meets each edge.
export { Button, buttonVariants } from './Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './Button';

// ButtonOld — the previous Button, DEPRECATED 2026-09-10, kept until 1.0.0 for the
// success and AI families, pill and circle shapes, elevation, ripple, badges and shortcut chips.
export { ButtonOld, ButtonOldVariants } from './ButtonOld';
export type { ButtonOldProps, ButtonOldVariantsType } from './ButtonOld';

// ButtonGroup
export { ButtonGroup, buttonGroupVariants } from './ButtonGroup';
export type { ButtonGroupProps, ButtonGroupVariants } from './ButtonGroup';

// Callout - the tinted inline message. DEPRECATED 2026-09-15: use Banner, which
// is the same surface with six tones instead of three.
export { Callout, calloutVariants } from './Callout';
export type { CalloutProps, CalloutTone, CalloutSize, CalloutVariant } from './Callout';

// Card — a surface that holds related content in the page. It does not open,
// close, float or freeze the page behind it; those are Modal and Popover, which
// borrow this surface and add their own behaviour. Clickable and collapsible
// ship as separate components so a control inside a control cannot be written.
export {
  Card,
  CardMedia,
  CardHeader,
  CardBody,
  CardFooter,
  ClickableCard,
  CollapsibleCard,
  cardVariants,
} from './Card';
export type {
  CardProps,
  CardOwnProps,
  CardSurface,
  CardPadding,
  CardMediaProps,
  CardHeaderProps,
  CardHeaderOwnProps,
  CardBodyProps,
  CardFooterProps,
  CardFooterOwnProps,
  ClickableCardProps,
  ClickableCardOwnProps,
  CollapsibleCardProps,
  CollapsibleCardOwnProps,
} from './Card';

// SelectableCard - an answer drawn as a card, its radio or checkbox at the top right.
// PickCard - the made choice folded into one of those cards, with a Change door (Pranjal, 2026-10-19).
export { SelectableCard, SelectableCardGroup, PickCard } from './SelectableCard';
export type {
  SelectableCardProps,
  SelectableCardGroupProps,
  SelectableCardType,
  SelectableCardLayout,
  PickCardProps,
} from './SelectableCard';

// ActionCard
export { ActionCard, actionCardVariants } from './ActionCard';
export type { ActionCardProps, ActionCardVariant } from './ActionCard';

// Checkbox
export * from './Checkbox';

// CodeWell — read-only monospace surface. Both Org Mgmt and Agent Fleet asked
// for exactly this in their audits.
export { CodeWell, codeWellVariants } from './CodeWell';
export type { CodeWellProps, CodeWellVariantsType, CodeWellSurface } from './CodeWell';

// Combobox
export { Combobox, comboboxTriggerVariants } from './Combobox';
export type {
  ComboboxProps,
  ComboboxOption,
  ComboboxSearch,
  ComboboxTriggerVariants,
  RenderOptionProps,
  RenderTriggerProps,
} from './Combobox';

// Command
export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from './Command';
export type {
  CommandProps,
  CommandDialogProps,
  CommandInputProps,
  CommandListProps,
  CommandEmptyProps,
  CommandGroupProps,
  CommandItemProps,
  CommandSeparatorProps,
  CommandShortcutProps,
} from './Command';

// Container
export { Container, containerVariants } from './Container';
export type { ContainerProps, ContainerVariants } from './Container';

// DateInput — the date field: the Input's box as a button with the 16 calendar
// glyph at the right, opening DatePicker below. Day-only, "YYYY-MM-DD"
// (Pranjal, 2026-09-22).
export { DateInput } from './DateInput';
export type { DateInputProps, DateInputSize } from './DateInput';

// DatePicker — the calendar on its own: month grid, min/max bounds, a today
// mark, Clear and Done. Since 2026-10-10 it can carry a time as well, which is
// what `formatDateTime`, `parseTime` and `timeSlots` are for; the note here used
// to say "No time picker (Pranjal, 2026-09-22)" and that ruling has moved.
export {
  DatePicker,
  formatDay,
  formatDateTime,
  parseDay,
  parseTime,
  timeSlots,
  toDay,
  MONTHS_SHORT,
} from './DatePicker';
export type { DatePickerProps, Day } from './DatePicker';

// Dialog
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogBody,
  DialogMedia,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
  useSubmitShortcut,
  useTypedConfirmation,
  DialogSteps,
} from './Dialog';
export type {
  DialogProps,
  DialogTriggerProps,
  DialogPortalProps,
  DialogOverlayProps,
  DialogContentProps,
  DialogBodyProps,
  DialogMediaProps,
  DialogHeaderProps,
  DialogFooterProps,
  DialogTitleProps,
  DialogDescriptionProps,
  DialogCloseProps,
} from './Dialog';

// DropdownMenu
export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
} from './DropdownMenu';
export type {
  DropdownMenuProps,
  DropdownMenuTriggerProps,
  DropdownMenuGroupProps,
  DropdownMenuPortalProps,
  DropdownMenuSubProps,
  DropdownMenuRadioGroupProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuSubContentProps,
  DropdownMenuContentProps,
  DropdownMenuItemProps,
  DropdownMenuCheckboxItemProps,
  DropdownMenuRadioItemProps,
  DropdownMenuLabelProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
} from './DropdownMenu';

// Backward compatibility (deprecated)
/** @deprecated Use DropdownMenu instead. Will be removed in v2.0.0 */
export { DropdownMenu as Dropdown } from './DropdownMenu';

// Flex
export { Flex, flexVariants } from './Flex';
export type { FlexProps, FlexVariants } from './Flex';

// Form
export {
  Form,
  FormField,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
  useForm,
} from './Form';
export type {
  UseFormOptions,
  UseFormReturn,
  FormRules,
  FormFieldRule,
  FormFieldBinding,
} from './Form';
export type {
  FormProps,
  FormFieldProps,
  FormLabelProps,
  FormControlProps,
  FormMessageProps,
  FormDescriptionProps,
} from './Form';

// Grid
export { Grid, gridVariants } from './Grid';
export type { GridProps, GridVariants } from './Grid';

// HoverCard
export {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardPortal,
  HoverCardArrow,
} from './HoverCard';
export type {
  HoverCardProps,
  HoverCardTriggerProps,
  HoverCardContentProps,
  HoverCardArrowProps,
} from './HoverCard';

// Icon
// `defaultStrokeFor` is the stroke ladder in one function: 1.75 when an icon draws at 16px or
// smaller, 1.5 above. Exported so a surface drawing its own SVG can match the library's weight
// rather than guessing at it (Nirav, 2026-10-11).
export { Icon, iconVariants, iconRegistry, iconNames, defaultStrokeFor } from './Icon';
export type { IconProps, IconVariants, IconName, IconSize, IconColor } from './Icon';

// IconTile — tinted container for a single icon. Org Mgmt's most duplicated
// inline pattern.
export { IconTile, iconTileVariants } from './IconTile';
export type {
  IconTileProps,
  IconTileVariantsType,
  IconTileTone,
  IconTileSize,
  IconTileShape,
} from './IconTile';

// Input
export { Input, InputVariants } from './Input';
export type { InputProps, InputVariantsType } from './Input';
// ChipInput - a field that turns typed values into chips: Enter, comma, space or a paste adds; Backspace takes back.
export { ChipInput } from './Input';
export type { ChipInputProps } from './Input';

// InputGroup
export {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupButton,
  InputGroupTextarea,
} from './InputGroup';
export type {
  InputGroupProps,
  InputGroupAddonProps,
  InputGroupInputProps,
  InputGroupTextProps,
  InputGroupButtonProps,
  InputGroupTextareaProps,
} from './InputGroup';

// Item - a general-purpose row. DEPRECATED 2026-09-15: no replacement; every row
// that exists here builds its own.
export { Item, itemVariants } from './Item';
export type { ItemProps, ItemVariants } from './Item';

// Kbd
export { Kbd, KbdVariants, usePlatform } from './Kbd';
export type {
  KbdProps,
  KbdKey,
  KbdNamedKey,
  KbdLayout,
  KbdVariant,
  KbdSize,
  KbdTone,
  KbdPlatform,
} from './Kbd';

// Label — the uppercase micro-heading, settling three competing letter-spacings
export { Label, labelVariants } from './Label';
export type { LabelProps, LabelVariantsType, LabelSize } from './Label';

// NumberInput — the number field with its own stepper, the native spinner
// hidden. Sits with Input, Textarea and Select on Foundation/Field
// (Pranjal, 2026-09-22).
export { NumberInput } from './NumberInput';
export type { NumberInputProps } from './NumberInput';

// DurationInput - days, hours and minutes in one box, each number with its unit word, a hairline between (Max runtime).
export { DurationInput, formatDuration, parseDuration, NO_LIMIT } from './DurationInput';
export type { DurationInputProps } from './DurationInput';

// OTPInput - a one-time-password field. DEPRECATED 2026-09-15: no replacement;
// the length, resend and expiry rules belong to the sign-in flow, not here.
export { OTPInput } from './OTPInput';
export type { OTPInputProps } from './OTPInput';

// Pagination
export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  paginationLinkVariants,
} from './Pagination';
export type {
  PaginationProps,
  PaginationContentProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationEllipsisProps,
} from './Pagination';

// Popover - one popover, three variants (2026-10-29): the empty card (PopoverContent), the action menu
// (PopoverActionMenu, its rules built in) and the quick filter (PopoverQuickFilter).
export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  PopoverClose,
  PopoverActionMenu,
  PopoverQuickFilter,
  popoverSurface,
} from './Popover';
// PopoverOld — the previous popover. DEPRECATED 2026-09-26: use Popover (the overlay surface, no private dark rule).
export {
  PopoverOld,
  PopoverOldTrigger,
  PopoverOldContent,
  PopoverOldAnchor,
  PopoverOldClose,
} from './PopoverOld';
export type {
  PopoverOldProps,
  PopoverOldContentProps,
  PopoverOldTriggerProps,
  PopoverOldCloseProps,
  PopoverOldAnchorProps,
} from './PopoverOld';
export type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverContentProps,
  PopoverVariant,
  PopoverAction,
  PopoverActionMenuProps,
  PopoverQuickFilterOption,
  PopoverQuickFilterProps,
} from './Popover';

// Progress — value fill with optional baseline and floor markers
export { Progress, progressVariants } from './Progress';
export type {
  ProgressProps,
  ProgressOwnProps,
  ProgressVariantsType,
  ProgressTone,
  ProgressSize,
} from './Progress';

// Radio
export * from './Radio';

// Resizable
export { ResizablePanelGroup, ResizablePanel, ResizableHandle } from './Resizable';
export type {
  ResizablePanelGroupProps,
  ResizablePanelProps,
  ResizableHandleProps,
} from './Resizable';

// RowList — the console's row family (Pranjal, 2026-10-28): the frame a list of rows sits in and its rows - a plain or
// pressable Row, a pick list's SelectableRow (tick box or radio), a LogRow - plus the compact KeyValueList and the
// Timeline. A drawer's label · value fact row is SheetField, in a SheetFields stack.
export {
  RowList,
  Row,
  RowTitle,
  SelectableRow,
  LogRow,
  KeyValueList,
  KeyValueItem,
  Timeline,
  TimelineItem,
} from './RowList';
export type {
  RowListProps,
  RowListDensity,
  RowProps,
  RowState,
  RowTitleProps,
  SelectableRowProps,
  SelectableRowControl,
  LogRowProps,
  KeyValueListProps,
  KeyValueItemProps,
  TimelineProps,
  TimelineItemProps,
  TimelineTone,
} from './RowList';

// ScrollArea
export { ScrollArea, ScrollAreaViewport, ScrollBar, ScrollAreaCorner } from './ScrollArea';
export type {
  ScrollAreaProps,
  ScrollAreaViewportProps,
  ScrollBarProps,
  ScrollAreaCornerProps,
  ScrollOrientation,
} from './ScrollArea';

// SecretDots — a masked secret, at a fixed length so it leaks nothing
export { SecretDots, BULLET_COUNT } from './SecretDots';
export type { SecretDotsProps, SecretDotsSize } from './SecretDots';

// Select
export { Select, selectTriggerVariants } from './Select';
export type {
  SelectProps,
  SelectOption,
  SelectOptionGroup,
  SelectMode,
  SelectSize,
} from './Select';

// TreeSelect - a pick from a tree in a dropdown: groups that fold, items, and what sits under each item, every level a checkbox
export { TreeSelect } from './TreeSelect';
export type {
  TreeSelectProps,
  TreeSelectGroup,
  TreeSelectItem,
  TreeSelectLeaf,
  TreeSelectNouns,
} from './TreeSelect';

// Separator
export { Separator, separatorVariants } from './Separator';
export type { SeparatorProps, SeparatorVariants } from './Separator';

// Sheet
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBand,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  sheetVariants,
  SHEET_SIZES,
  SheetIdentity,
  SheetSection,
  SheetField,
  SheetFields,
  SheetFigures,
  SheetTitleMenu,
  SheetSwitcher,
  SheetNavigation,
  SheetPage,
  SheetNavigationTitle,
  useSheetNavigation,
  useSheetLeaveGuard,
  useSheetPageScroll,
} from './Sheet';
export type {
  SheetIdentityProps,
  SheetSectionProps,
  SheetFieldProps,
  SheetFieldRatio,
  SheetFieldsProps,
  SheetFigure,
  SheetFiguresProps,
  SheetTitleMenuOption,
  SheetTitleMenuProps,
  SheetSwitcherItem,
  SheetSwitcherProps,
  SheetNavigationEntry,
  SheetNavigationProps,
  UseSheetNavigationReturn,
  SheetPageProps,
  SheetProps,
  SheetTriggerProps,
  SheetPortalProps,
  SheetOverlayProps,
  SheetContentProps,
  SheetHeaderProps,
  SheetBandProps,
  SheetBodyProps,
  SheetFooterProps,
  SheetTitleProps,
  SheetDescriptionProps,
  SheetCloseProps,
  SheetSide,
  SheetSize,
  SheetLayout,
  SheetInset,
  SheetVariants,
  SheetLeaveGuard,
} from './Sheet';

// LeftNavOld — the previous settings-only navigation. DEPRECATED 2026-09-03: use LeftNav.
export {
  LeftNavOld,
  LeftNavExit,
  LeftNavSearch,
  LeftNavBody,
  LeftNavSection,
  LeftNavGroup,
  LeftNavExpandable,
  LeftNavItem,
  LeftNavFooter,
  DataLeftNav,
  leftNavItemVariants,
  useLeftNavLevels,
} from './LeftNavOld';
export type {
  LeftNavOldProps,
  LeftNavExitProps,
  LeftNavSearchProps,
  LeftNavBodyProps,
  LeftNavSectionProps,
  LeftNavGroupProps,
  LeftNavExpandableProps,
  LeftNavItemProps,
  LeftNavFooterProps,
  DataLeftNavProps,
  LeftNavConfig,
  LeftNavConfigItem,
  UseLeftNavLevels,
  UseLeftNavLevelsOptions,
} from './LeftNavOld';

// LeftNav — the product navigation: the workspace rail, then the Settings and
// Agent Fleet floors. Ported from the merged console; replaced LeftNavOld 2026-09-03.
export { LeftNav, LeftNavTrigger } from './LeftNav';
export type {
  LeftNavAccount,
  LeftNavBoard,
  LeftNavCollection,
  LeftNavOrg,
  LeftNavProps,
  LeftNavTheme,
  LeftNavTriggerProps,
  LeftNavSettingsItem,
  LeftNavSettingsSection,
  LeftNavView,
} from './LeftNav';

// Sidebar
export {
  Sidebar,
  SidebarHeader,
  SidebarSearch,
  SidebarContent,
  SidebarSection,
  SidebarLabel,
  SidebarCollapse,
  SidebarItem,
  SidebarFooter,
  sidebarVariants,
} from './Sidebar';
export type {
  SidebarProps,
  SidebarVariants,
  SidebarHeaderProps,
  SidebarSearchProps,
  SidebarContentProps,
  SidebarSectionProps,
  SidebarLabelProps,
  SidebarCollapseProps,
  SidebarItemProps,
  SidebarFooterProps,
} from './Sidebar';

// Skeleton
export { Skeleton, skeletonVariants } from './Skeleton';
export type { SkeletonProps, SkeletonVariants } from './Skeleton';

// Spinner
export { Spinner, spinnerVariants } from './Spinner';
export type { SpinnerProps, SpinnerVariants } from './Spinner';

// Stack
export { Stack, stackVariants } from './Stack';
export type { StackProps, StackVariants } from './Stack';

// Stepper — a named, ordered journey with a place you are now. Not Tabs: if you
// can do them in any order, it is Tabs. Not Progress either, which is one number
// with no names. `layout="vertical"` sets the same journey down a left rail, as
// the navigation of a two-column flow (Pranjal, 2026-10-11: "a variant not a new
// component"). The console called that VerticalStepper locally; there is no such
// export here, and a page moving over renames it at the call.
export { Stepper, stepperVariants } from './Stepper';
export type {
  StepperProps,
  StepperOwnProps,
  StepperVariantsType,
  StepperStep,
  StepperLayout,
  StepState,
} from './Stepper';

// Switch
export { MotadataSwitch, motadataSwitchRootVariants, motadataSwitchThumbVariants } from './Switch';
export type { MotadataSwitchProps, MotadataSwitchVariants } from './Switch';

// TableOld — the previous TableOld family: primitives, DataTableOld, menus, pager, bulk bar and hooks.
// DEPRECATED 2026-09-07: use TableOld / DataTableOld, the merged console Users table.
export {
  TableOld,
  TableHeaderOld,
  TableBodyOld,
  TableFooterOld,
  TableRowOld,
  TableGroupRowOld,
  TableExpandTriggerOld,
  TableHeadOld,
  TableCellOld,
  TableCaptionOld,
  tableHeadOldVariants,
  tableCellOldVariants,
  tableRowOldVariants,
  tableGroupRowOldVariants,
  TableToolbarOld,
  TableToolbarActionsOld,
  TableSortMenuOld,
  TableViewMenuOld,
  TableViewSwitcherOld,
  TablePaginationOld,
  TableBulkBarOld,
  TableBulkActionOld,
  TableBulkSeparatorOld,
  DataTableOld,
  TableFilterMenuOld,
  TableFilterChipsOld,
  TableColumnMenuOld,
  TableColumnBoundaryOld,
  useColumnWidthsOld,
  useColumnReorderOld,
  useTableColumnsOld,
  toCsvOld,
  useTableFiltersOld,
  useTablePaginationOld,
  useTableSelectionOld,
  useTableSortOld,
  useSavedViewsOld,
  useInfiniteScrollOld,
} from './TableOld';
export type {
  ColumnWidthsOld,
  UseColumnWidthsOld,
  UseColumnWidthsOldOptions,
  TableOldProps,
  TableHeaderOldProps,
  TableBodyOldProps,
  TableFooterOldProps,
  TableRowOldProps,
  TableHeadOldProps,
  TableCellOldProps,
  TableCaptionOldProps,
  TableGroupRowOldProps,
  TableExpandTriggerOldProps,
  TableDensityOld,
  TableAlignOld,
  TableSortOrderOld,
  TableIndentOld,
  TableToolbarOldProps,
  TableToolbarActionsOldProps,
  TableSortMenuOldProps,
  TableViewMenuOldProps,
  TableViewSwitcherOldProps,
  TablePaginationOldProps,
  TableViewSummaryOld,
  TableBulkBarOldProps,
  TableBulkActionOldProps,
  TableFilterMenuOldProps,
  TableFilterChipsOldProps,
  DataTableOldProps,
  TableColumnMenuOldProps,
  TableColumnBoundaryOldProps,
  TableColumnDefOld,
  TableColumnViewOld,
  TableColumnsStateOld,
  UseTableColumnsOld,
  DataTableViewStateOld,
  TableViewOld,
  UseSavedViewsOld,
  UseSavedViewsOldOptions,
  UseInfiniteScrollOld,
  UseInfiniteScrollOldOptions,
} from './TableOld';

// Table — the merged console Users table (7 September 2026): the card, its
// frozen row-number, Name and Action columns, headings that sort, move, resize
// and carry a menu, a select-all scope, the bulk bar, the pager and the
// "Load more" footer, the blank states, and DataTable, which assembles them
// with the Toolbar strip. Every pill inside is Badge.
export {
  Table,
  TableViewport,
  TableColGroup,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  // TableGroupRow - a title row between the rows naming the group under it (the Credentials step's types).
  TableGroupRow,
  // TableCheckCell - a checkbox as a cell's value, centred in a 28 square that takes the click (the Notify matrix).
  TableCheckCell,
  TableHead,
  TableSelectionCell,
  TableNumberCell,
  TableNumberHead,
  TableLeadHead,
  TableLeadCell,
  TableSelectAll,
  TableTailCell,
  tableCellVariants,
  tableHeadVariants,
  tableRowVariants,
  TABLE_GUTTER,
  TABLE_COLUMN_WIDTH,
  TABLE_COLUMN_MIN,
  TABLE_COLUMN_MAX,
  TableBulkBar,
  TableBulkAction,
  TableBulkSeparator,
  TablePager,
  TableLoadMore,
  TableBlank,
  TableSkeleton,
  TableColumnsPanel,
  TableInsertPanel,
  PersonCell,
  ContactChips,
  TagList,
  TableEmptyValue,
  DataTable,
  useTableColumns,
  useTableSelection,
  useTableSort,
  useTablePaging,
  useColumnDrag,
} from './Table';
export type {
  TableSortDirection,
  TableSortState,
  TableAlign,
  TableColumnDef,
  TableColumnsLayout,
  TablePagingMode,
  TableBlankKind,
  TableProps,
  TableViewportProps,
  TableColGroupProps,
  TableRowProps,
  TableCellProps,
  TableGroupRowProps,
  TableCheckCellProps,
  TableHeadProps,
  TableSelectionCellProps,
  TableNumberCellProps,
  TableNumberHeadProps,
  TableSelectAllProps,
  TableBulkBarProps,
  TableBulkActionProps,
  TablePagerProps,
  TableLoadMoreProps,
  TableBlankProps,
  TableSkeletonProps,
  TableColumnsPanelProps,
  TableColumnsPanelColumn,
  TableInsertPanelProps,
  PersonCellProps,
  ContactChipsProps,
  TagListProps,
  DataTableProps,
  DataTableQuickFilter,
  DataTableFilterGroup,
  DataTableBlankCopy,
  DataTableNameColumn,
  UseTableColumns,
  UseTableColumnsOptions,
  UseTableSelection,
  UseTableSort,
  UseTablePaging,
  UseTablePagingOptions,
  UseColumnDrag,
  UseColumnDragOptions,
  ColumnDragState,
} from './Table';

// Tabs
export { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs';
export type {
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsContentProps,
  TabsVariant,
} from './Tabs';

// TagPill — a label a person put there and can take away. Badge is the other
// half of the pair: a label the system applies, which nobody removes.
export { TagPill, tagPillVariants } from './TagPill';
export type {
  TagPillProps,
  TagPillOwnProps,
  TagPillVariants,
  TagPillShape,
  TagPillEmphasis,
} from './TagPill';

// AddPill - the dashed "+ Add" pill that ends a row of tags; ported from the console's AddChip (2026-10-13).
export { AddPill } from './TagPill';
export type { AddPillProps, AddPillOwnProps } from './TagPill';

// InlineTags — a row of TagPills with a dashed "Add tag" that opens a field in place;
// suggested tags under it while open, earlier tags listed as you type (2026-09-29).
export { InlineTags } from './InlineTags';
export type { InlineTagsProps, InlineTagsOwnProps } from './InlineTags';

// TagPillOld — the previous tag (24px, 10px inset, 4px square corner, no outline).
// DEPRECATED 2026-09-04: use TagPill.
export { TagPillOld, tagPillOldVariants } from './TagPillOld';
export type {
  TagPillOldProps,
  TagPillOldOwnProps,
  TagPillOldVariants,
  TagPillOldShape,
} from './TagPillOld';

// Textarea
export { Textarea, textareaVariants } from './Textarea';
export type { TextareaProps, TextareaVariants } from './Textarea';

// Toast
export { Toast, toast } from './Toast';
export type {
  ToastProps,
  ToastPosition,
  ToastTheme,
  ToastType,
  ToasterProps,
  ToastFunction,
  PromiseToastOptions,
} from './Toast';

// Toggle
export { Toggle, toggleVariants } from './Toggle';
export type { ToggleProps, ToggleVariants } from './Toggle';

// ToggleGroup
export {
  ToggleGroup,
  ToggleGroupItem,
  toggleGroupVariants,
  toggleGroupItemVariants,
} from './ToggleGroup';
export type {
  ToggleGroupProps,
  ToggleGroupSingleProps,
  ToggleGroupMultipleProps,
  ToggleGroupItemProps,
  ToggleGroupVariants,
  ToggleGroupItemVariants,
} from './ToggleGroup';

// Toolbar — the strip, its sections, and ToolbarButton: the 32px control with the
// four states (rest, hover, open, active with a count or a dot). Toolbar IS the
// console's 60px list-page strip; the old general strip is ToolbarOld. Ported 2026-09-04.
export {
  Toolbar,
  ToolbarSection,
  ToolbarSpacer,
  ToolbarButton,
  toolbarVariants,
  toolbarButtonVariants,
} from './Toolbar';
export type {
  ToolbarProps,
  ToolbarVariants,
  ToolbarButtonProps,
  ToolbarButtonOwnProps,
  ToolbarButtonVariants,
} from './Toolbar';

// ToolbarOld — the previous general-purpose strip (compact, spacious, padding
// switches). DEPRECATED 2026-09-04: use Toolbar.
export { ToolbarOld, ToolbarOldSection, ToolbarOldSpacer, toolbarOldVariants } from './ToolbarOld';
export type { ToolbarOldProps, ToolbarOldVariants } from './ToolbarOld';

// KpiCard — the merged console KPI tile: one metric or a group, and the strip that holds them (2026-09-07)
export {
  KpiCard,
  KpiStrip,
  KpiGaugeOld,
  KpiBarsOld,
  formatKpiValue,
  KPI_FLOOR,
  KPI_CHART_WIDTH,
} from './KpiCard';
export type {
  KpiCardProps,
  KpiCardSize,
  KpiCardVariant,
  KpiSingleCardProps,
  KpiGroupCardProps,
  KpiMetricProps,
  KpiTrend,
  KpiTrendTone,
  KpiStripProps,
  KpiGaugeProps,
  KpiGaugeShape,
  KpiGaugeTone,
  KpiGaugeZone,
  KpiBarsProps,
} from './KpiCard';

// Tooltip — the merged console bubble on the library engine (2026-09-07)
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from './Tooltip';
export type {
  TooltipProps,
  TooltipTriggerProps,
  TooltipContentProps,
  TooltipContentRef,
  TooltipProviderProps,
} from './Tooltip';

// TooltipOld — the previous Tooltip, DEPRECATED 2026-09-07, kept for side-by-side review until 1.0.0
export { TooltipOld, TooltipTriggerOld, TooltipContentOld, TooltipProviderOld } from './TooltipOld';
export type {
  TooltipOldProps,
  TooltipTriggerOldProps,
  TooltipContentOldProps,
  TooltipContentOldRef,
  TooltipProviderOldProps,
} from './TooltipOld';

// Upload
export {
  Upload,
  UploadFileRow,
  uploadVariants,
  formatFileSize,
  useUploadFiles,
  validateSelection,
  matchesAccept,
  describeAccept,
} from './Upload';
export type {
  UploadProps,
  UploadOwnProps,
  UploadFileRowProps,
  UploadFileRowOwnProps,
  UploadItem,
  UploadKind,
  UploadStatus,
  UploadFailure,
  UploadRejection,
  UploadRejectionReason,
  UploadSender,
  UploadSenderContext,
  UploadVariantsType,
} from './Upload';

// PageFrame — the content column, and the ONLY scroll container on a page. The
// rail beside it never scrolls; everything pinned is a sticky child of the frame
// rather than a nested scroller. It publishes the sticky ladder as custom
// properties, so a table docks at `--mdt-thead-top` without being told what the
// bands above it are. Shipped in 0.5.0 but never exported, so nothing could
// import it (2026-09-11).
export { PageFrame, PageHeader, PageHero, PageBand, PageSurface } from './PageFrame';
export type {
  PageFrameProps,
  PageHeaderProps,
  PageHeroProps,
  PageBandProps,
  PageSurfaceProps,
  PageBandVariant,
} from './PageFrame';

// ── Deprecated 2 (2026-09-22) — the versions these parts replaced on this branch; kept for
// side-by-side review under "Deprecated 2/…" in the gallery; Nirav sets the removal version.
// InputOld2 — the Input before 2026-09-12. DEPRECATED 2026-09-22: use Input.
export { InputOld2, inputOld2Variants } from './InputOld2';
export type { InputOld2Props, InputOld2VariantsType } from './InputOld2';
// TextareaOld2 — the Textarea before 2026-09-17. DEPRECATED 2026-09-22: use Textarea.
export { TextareaOld2, textareaOld2Variants } from './TextareaOld2';
export type { TextareaOld2Props, TextareaOld2Variants } from './TextareaOld2';
// PopoverOld2 — the Popover before 2026-10-29 (the overlay surface only). DEPRECATED 2026-10-29: use Popover.
export {
  PopoverOld2,
  PopoverOld2Trigger,
  PopoverOld2Content,
  PopoverOld2Anchor,
  PopoverOld2Close,
  popoverOld2Surface,
} from './PopoverOld2';
export type {
  PopoverOld2Props,
  PopoverOld2ContentProps,
  PopoverOld2TriggerProps,
  PopoverOld2CloseProps,
  PopoverOld2AnchorProps,
} from './PopoverOld2';
// SelectOld2 — the Select before 2026-09-17. DEPRECATED 2026-09-22: use Select.
export { SelectOld2, selectOld2TriggerVariants } from './SelectOld2';
export type {
  SelectOld2Props,
  SelectOld2Option,
  SelectOld2OptionGroup,
  SelectOld2Mode,
  SelectOld2Size,
  SelectOld2TriggerVariant,
  SelectOld2Placement,
  SelectOld2TriggerRenderProps,
  SelectOld2ItemRenderProps,
  SelectOld2PillHoverCardRenderProps,
  SelectOld2State,
  SelectOld2TriggerProps,
  SelectOld2ContentProps,
  SelectOld2ItemProps,
  SelectOld2SearchProps,
  SelectOld2PillProps,
  SelectOld2EmptyProps,
  SelectOld2LoadingProps,
  SelectOld2GroupProps,
  SelectOld2LabelProps,
  SelectOld2SeparatorProps,
  SelectOld2ValueProps,
} from './SelectOld2';
// AvatarOld2 — the Avatar and AvatarStack before 2026-09-21. DEPRECATED 2026-09-22: use Avatar.
export {
  AvatarOld2,
  AvatarStackOld2,
  avatarOld2Variants,
  toneForNameOld2,
  initialsForNameOld2,
} from './AvatarOld2';
export type {
  AvatarOld2Props,
  AvatarOld2OwnProps,
  AvatarStackOld2Props,
  AvatarOld2VariantsType,
  AvatarOld2Tone,
  AvatarOld2Size,
  AvatarOld2Shape,
} from './AvatarOld2';
// SwitchOld2 — the MotadataSwitch before 2026-09-22. DEPRECATED 2026-09-22: use MotadataSwitch.
export {
  MotadataSwitchOld2,
  motadataSwitchOld2RootVariants,
  motadataSwitchOld2ThumbVariants,
} from './SwitchOld2';
export type { MotadataSwitchOld2Props, MotadataSwitchOld2Variants } from './SwitchOld2';
// TableOld2 — the merged console Users table family before 2026-09-11. DEPRECATED 2026-09-22: use Table / DataTable.
// Every name in that barrel already carries Old2, so the star form is clash-free.
export * from './TableOld2';

// TabsOld2 — the Tabs before 2026-09-22 (the console's tabs ruling of 2026-09-17 came into the library). DEPRECATED 2026-09-22: use Tabs.
export {
  TabsOld2,
  TabsListOld2,
  TabsTriggerOld2,
  TabsContentOld2,
  TabsAddOld2,
  useEditableTabsOld2,
} from './TabsOld2';
export type {
  TabsOld2Props,
  TabsListOld2Props,
  TabsTriggerOld2Props,
  TabsContentOld2Props,
  TabsAddOld2Props,
  TabsOld2Variant,
  EditableTabOld2,
  UseEditableTabsOld2,
  UseEditableTabsOld2Options,
} from './TabsOld2';

// ── Ported from the console, 2026-10-13 (Pranjal: the parts the console had hand-built) ───────────────

// OverflowCount - the quiet "+N" whose tooltip lists the hidden values (scopes, teams, members); same look as TagList's.
export { OverflowCount } from './OverflowCount';
export type { OverflowCountProps, OverflowCountOwnProps } from './OverflowCount';

// EmptyState - an empty state for drawers and tabs, outside a table (the table keeps TableBlank).
export { EmptyState } from './EmptyState';
export type { EmptyStateProps } from './EmptyState';

// CopyField - one line holding a value and an icon-only copy that says "Copied"; optional mask.
export { CopyField } from './CopyField';
export type { CopyFieldProps } from './CopyField';

// InfoTip - the filled info mark; its explainer on hover, focus and press, optional "Learn more".
export { InfoTip } from './InfoTip';
export type { InfoTipProps, InfoTipLearnMore } from './InfoTip';

// BannerStack - several page notices folded into one fanned stack, ordered by tone, opening on hover or focus.
export { BannerStack } from './BannerStack';
export type { BannerStackProps, BannerStackOwnProps, BannerStackItem } from './BannerStack';

// ConfirmDialog - the ready-made confirm, with an optional "type the word to confirm" and a busy action.
export { ConfirmDialog } from './ConfirmDialog';
export type { ConfirmDialogProps, ConfirmDialogTone, ConfirmDialogWidth } from './ConfirmDialog';

// PhoneInput - a country code and the number in one field.
export {
  PhoneInput,
  PHONE_COUNTRIES,
  countryName,
  dialOf,
  joinPhone,
  phonePlaceholder,
  splitPhone,
} from './PhoneInput';
export type { PhoneInputProps, PhoneCountry, PhoneInputValue } from './PhoneInput';

// InputAction - an action inside a field at its right end, behind a border-to-border hairline (Browse, Replace, Copy).
export { InputAction } from './InputAction';
// PathBrowserDialog - the centred dialog Browse opens: a store's paths as a tree, Sync now, Use this path.
export { PathBrowserDialog } from './InputAction';
export type { InputActionProps, PathBrowserDialogProps, PathBrowserSource } from './InputAction';
// TreeView - a bordered box of folders that open and shut and items that are picked (the Browse popup's path tree).
export { TreeView } from './TreeView';
export type { TreeViewNode, TreeViewProps } from './TreeView';
// TargetBuilder - a list of targets built one at a time: pick a type, type the value, Add; each row editable in place.
export { TargetBuilder } from './TargetBuilder';
export type { TargetBuilderProps, TargetEntry, TargetKind } from './TargetBuilder';
// KeyValuesBuilder - rows of a picked key and its values typed in as chips (custom ports by protocol, tags by category).
export { KeyValuesBuilder } from './TargetBuilder';
export type { KeyValuesBuilderProps, KeyValuesOption, KeyValuesRow } from './TargetBuilder';

// ── Ported from the console, 2026-10-28 (Pranjal: "push everything in storybook now. Dont leave anything") ──────────

// RequiredMark - the red asterisk after the label of a field that must be filled in; every library field draws it.
export { RequiredMark } from './RequiredMark';
export type { RequiredMarkProps } from './RequiredMark';

// CopyTip - wraps a copy control: "Copy" under the pointer, "Copied" for 1.4 s after a press (CopyField's button too).
export { CopyTip } from './CopyField';
export type { CopyTipProps, CopyTipControl } from './CopyField';

// OverflowTip - mounted once: anything cut with "…" or a line clamp shows its full text in the tooltip on hover.
export { OverflowTip } from './OverflowTip';

// Slider - one number between two limits: the value on the handle, a ruler, the saved value and a reset, typeable.
export { Slider } from './Slider';
export type { SliderProps } from './Slider';
// EChart - a chart drawn by ECharts wearing the design system's colours, with the token-to-theme bridge it reads
// through. The first thing in the library that actually paints with the eight series colours.
export {
  EChart,
  LineChart,
  BarChart,
  TrendLine,
  ColumnChart,
  BarList,
  StatusBlocks,
  Histogram,
  StackedBars,
  KpiGauge,
  KpiBars,
  Sparkline,
  SegmentGauge,
  sparkScale,
  echarts,
  buildTheme,
  readPalette,
  readTheme,
  scaleColors,
  seriesColors,
  statusColors,
  tokenColor,
  tokenValue,
  SCALE_STEPS,
  SERIES_COUNT,
  HEADROOM,
  withHeadroom,
  LARGE,
  PROGRESSIVE_FROM,
  planFor,
  pointsIn,
} from './EChart';
export type {
  EChartProps,
  ChartRenderer,
  ChartRendererProps,
  ChartPalette,
  EChartsTheme,
  ChartPoint,
  ChartSeries,
  SeriesChartProps,
  LineChartProps,
  BarChartProps,
  LoadPlan,
  SparkScale,
  SparklineProps,
  SparklineSize,
  SparklineTone,
  SegmentGaugePart,
  SegmentGaugeProps,
  SegmentGaugeSize,
  SegmentGaugeTone,
} from './EChart';
// Chart - the console Health's hand-drawn charts, each with the one-line hover (ChartTip): columns, a bar list, a
// status history, a trend line, a histogram against a budget, a heat table and the stacked bars of Module health.
export {
  ChartTip,
  ColumnChartOld,
  BarListOld,
  StatusBlocksOld,
  TrendLineOld,
  HistogramOld,
  HeatTable,
  StackedBarsOld,
} from './Chart';
export type {
  ChartTipProps,
  ChartCountTone,
  ColumnChartColumn,
  ColumnChartProps,
  BarListRow,
  BarListProps,
  StatusBlock,
  StatusBlocksProps,
  TrendPoint,
  TrendLineProps,
  HistogramProps,
  HeatCell,
  HeatRow,
  HeatTableProps,
  StackedBarsTone,
  StackedBarsSeries,
  StackedBarsRow,
  StackedBarsSide,
  StackedBarsProps,
} from './Chart';

// Text and Heading — type on the scale as components (2026-12-24)
export { Text, textVariants } from './Text';
export type {
  TextElement,
  TextLeading,
  TextProps,
  TextSize,
  TextTone,
  TextTruncate,
  TextWeight,
} from './Text';
export { Heading } from './Heading';
export type { HeadingLevel, HeadingProps, HeadingSize } from './Heading';
