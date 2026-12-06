"use client"

import * as React from "react"
import { Autocomplete } from "@base-ui/react/autocomplete"

import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  InputGroup,
  InputGroupAddon,
} from "@/components/ui/input-group"
import { SearchIcon, CheckIcon } from "lucide-react"

// Base UI Autocomplete, rendered `inline` and always open, does the keyboard
// highlight and item activation. It has no `items` here (items are JSX
// children), so filtering is ours: an item that doesn't match unmounts, which
// keeps it out of Base UI's index registry. Items report themselves so groups
// and the empty state know when they have nothing to show.

type CommandFilter = (value: string, search: string, keywords?: string[]) => number

type CommandContextValue = {
  search: string
  setSearch: (search: string) => void
  /** The mounted input's `onValueChange`, fired on typing. */
  onSearchChange: React.RefObject<((search: string) => void) | undefined>
  shouldFilter: boolean
  filter: CommandFilter
  label?: string
  count: number
  register: () => () => void
}

const CommandContext = React.createContext<CommandContextValue | null>(null)
const CommandGroupContext = React.createContext<(() => () => void) | null>(null)

function useCommand() {
  const ctx = React.useContext(CommandContext)
  if (!ctx) throw new Error("Command parts must be used inside <Command>")
  return ctx
}

function useCounter() {
  const [count, setCount] = React.useState(0)
  const register = React.useCallback(() => {
    setCount((c) => c + 1)
    return () => setCount((c) => c - 1)
  }, [])
  return [count, register] as const
}

/** Text of a React tree, standing in for the DOM textContent of an item that may not be mounted. */
function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(textOf).join("")
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return textOf(node.props.children)
  }
  return ""
}

function Command({
  className,
  label,
  shouldFilter = true,
  filter,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Accessible label for the search input. */
  label?: string
  /** Set false to show every item and filter outside (e.g. async search). */
  shouldFilter?: boolean
  /** Item is shown when this returns > 0. Default: case- and accent-insensitive substring of value or keywords. */
  filter?: CommandFilter
}) {
  const [search, setSearch] = React.useState("")
  const onSearchChange = React.useRef<((search: string) => void) | undefined>(undefined)
  const [count, register] = useCounter()
  const { contains } = Autocomplete.useFilter()

  const ctx = React.useMemo<CommandContextValue>(
    () => ({
      search,
      setSearch,
      onSearchChange,
      shouldFilter,
      filter:
        filter ??
        ((value, query, keywords = []) =>
          [value, ...keywords].some((s) => contains(s, query)) ? 1 : 0),
      label,
      count,
      register,
    }),
    [search, shouldFilter, filter, contains, label, count, register]
  )

  return (
    <CommandContext.Provider value={ctx}>
      <div
        data-slot="command"
        className={cn(
          "flex size-full flex-col overflow-hidden rounded-(--command-radius,var(--radius-md))! bg-popover p-1 text-popover-foreground",
          className
        )}
        {...props}
      >
        {/* Inside the div: Root also renders a visually hidden form input after its children. */}
        <Autocomplete.Root
          inline
          open
          // Switching to "always" when items appear re-runs Base UI's highlight of the
          // first item; items that mount after the Root (multi-select popup) need it.
          autoHighlight={count > 0 ? "always" : true}
          keepHighlight
          loopFocus={false}
          value={search}
          onValueChange={(next) => {
            setSearch(next)
            onSearchChange.current?.(next)
          }}
        >
          {children}
        </Autocomplete.Root>
      </div>
    </CommandContext.Provider>
  )
}

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
  children: React.ReactNode
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <DialogContent
        className={cn(
          "top-1/3 translate-y-0 overflow-hidden rounded-(--command-radius,var(--radius-md))! p-0",
          className
        )}
        showCloseButton={showCloseButton}
      >
        {children}
      </DialogContent>
    </Dialog>
  )
}

type CommandInputProps = Omit<React.ComponentProps<"input">, "value"> & {
  /** Controlled search text. */
  value?: string
  onValueChange?: (search: string) => void
}

/** The bare search input, wired to the Command's search. `CommandInput` adds the styled frame. */
function CommandInputPrimitive({ value, onValueChange, ...props }: CommandInputProps) {
  const { setSearch, onSearchChange, label } = useCommand()
  React.useLayoutEffect(() => {
    onSearchChange.current = onValueChange
  })
  React.useLayoutEffect(() => {
    if (value !== undefined) setSearch(value)
  }, [value, setSearch])
  return (
    <Autocomplete.Input
      aria-label={label}
      {...props}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        // Enter picks an item, never submits a surrounding form.
        if (event.key === "Enter" && !event.nativeEvent.isComposing) event.preventDefault()
      }}
    />
  )
}

function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="h-8! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <CommandInputPrimitive
          data-slot="command-input"
          className={cn(
            "w-full text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <Autocomplete.List
      data-slot="command-list"
      className={cn(
        "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className
      )}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<"div">) {
  if (useCommand().count > 0) return null
  return (
    <div
      data-slot="command-empty"
      role="presentation"
      className={cn("py-6 text-center text-sm", className)}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  heading,
  forceMount,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  heading?: React.ReactNode
  /** Keep the group visible while searching even when none of its items match. */
  forceMount?: boolean
}) {
  const { search, shouldFilter } = useCommand()
  const [count, register] = useCounter()
  return (
    <CommandGroupContext.Provider value={register}>
      <Autocomplete.Group
        data-slot="command-group"
        hidden={!!search && shouldFilter && !forceMount && count === 0}
        className={cn(
          "overflow-hidden p-1 text-foreground **:data-[slot=command-group-heading]:px-2 **:data-[slot=command-group-heading]:py-1.5 **:data-[slot=command-group-heading]:text-xs **:data-[slot=command-group-heading]:font-medium **:data-[slot=command-group-heading]:text-muted-foreground",
          className
        )}
        {...props}
      >
        {heading && (
          <Autocomplete.GroupLabel data-slot="command-group-heading">
            {heading}
          </Autocomplete.GroupLabel>
        )}
        {children}
      </Autocomplete.Group>
    </CommandGroupContext.Provider>
  )
}

function CommandSeparator({
  className,
  alwaysRender,
  ...props
}: React.ComponentProps<"div"> & {
  /** Keep the separator while searching. */
  alwaysRender?: boolean
}) {
  if (useCommand().search && !alwaysRender) return null
  return (
    <Autocomplete.Separator
      data-slot="command-separator"
      className={cn("-mx-1 h-px bg-border", className)}
      {...props}
    />
  )
}

type CommandItemProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  /** Defaults to the item's text. Passed to `onSelect` and matched by the filter. */
  value?: string
  /** Extra strings the filter matches. */
  keywords?: string[]
  disabled?: boolean
  /** Render even when the filter rejects it. */
  forceMount?: boolean
  onSelect?: (value: string) => void
}

function CommandItem({ value, keywords, forceMount, children, ...props }: CommandItemProps) {
  const { search, shouldFilter, filter } = useCommand()
  const itemValue = (value ?? textOf(children)).trim()
  const query = search.trim()
  const visible =
    forceMount || !shouldFilter || !query || filter(itemValue, query, keywords) > 0
  if (!visible) return null
  return (
    <CommandItemImpl value={itemValue} {...props}>
      {children}
    </CommandItemImpl>
  )
}

function CommandItemImpl({
  className,
  children,
  value,
  disabled,
  onSelect,
  ...props
}: Omit<CommandItemProps, "keywords" | "forceMount"> & { value: string }) {
  const { register } = useCommand()
  const registerInGroup = React.useContext(CommandGroupContext)
  React.useLayoutEffect(() => {
    const leave = register()
    const leaveGroup = registerInGroup?.()
    return () => {
      leave()
      leaveGroup?.()
    }
  }, [register, registerInGroup])

  const itemProps = {
    "data-slot": "command-item",
    className: cn(
      "group/command-item relative flex cursor-default items-center gap-2 rounded-(--command-item-radius,var(--radius-sm)) px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-highlighted:bg-muted data-highlighted:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-highlighted:*:[svg]:text-foreground",
      className
    ),
    ...props,
    children: (
      <>
        {children}
        <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
      </>
    ),
  }

  // A disabled item stays out of Base UI's list so arrow keys skip it.
  if (disabled) {
    return <div role="option" aria-disabled="true" data-disabled="true" {...itemProps} />
  }

  return (
    <Autocomplete.Item
      value={value}
      {...itemProps}
      onClick={(event) => {
        // Run our onSelect instead of Base UI's selection, which would fill the input.
        event.preventBaseUIHandler()
        onSelect?.(value)
      }}
      onMouseUp={(event) => event.preventBaseUIHandler()}
    />
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-highlighted/command-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandInputPrimitive,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
