"use client";

import { ChevronDownIcon, CrossSmallIcon } from "blode-icons-react";
import { useCombobox, useMultipleSelection } from "downshift";
import type { UseMultipleSelectionStateChange } from "downshift";
import * as React from "react";

import { cn } from "cn";
import { Popover, PopoverAnchor, PopoverContent } from "@/registry/default/ui/popover";

import { Badge } from "@/registry/default/ui/badge";
import type { BadgeProps } from "@/registry/default/ui/badge";

export interface MultiComboboxOption {
  description?: string;
  id?: string | number;
  label?: string;
  variant?: BadgeProps["variant"];
}

export type OnMultiChangeParams = (
  changes: UseMultipleSelectionStateChange<MultiComboboxOption>,
) => void;

export interface MultiComboboxProps {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  create?: boolean;
  disabled?: boolean;
  id?: string;
  inputClassName?: string;
  maxDropdownHeight?: number;
  onChange?: OnMultiChangeParams;
  onInputChange?: (value: string) => void;
  options: MultiComboboxOption[];
  placeholder?: string;
  ref?: React.Ref<MultiComboboxRef>;
  startOpen?: boolean;
  values?: MultiComboboxOption[];
}

export interface MultiComboboxRef {
  clearInput: () => void;
}

const CREATE_OPTION_ID = "__create__";

/** `Next Release` becomes `next_release`, so a created option has a stable id. */
const toOptionId = (label: string) =>
  label
    .normalize("NFKD")
    .replaceAll(/\p{M}/gu, "")
    .replaceAll(/(?<=[\p{Ll}\p{N}])(?=\p{Lu})/gu, "_")
    .replaceAll(/[^\p{L}\p{N}]+/gu, "_")
    .replaceAll(/^_+|_+$/gu, "")
    .toLowerCase() || label;

const uniqueById = (options: MultiComboboxOption[]) => [
  ...new Map(options.map((option) => [option.id, option])).values(),
];

const getVisibleOptions = ({
  create,
  inputValue,
  options,
  selectedItems,
}: {
  create: boolean;
  inputValue: string;
  options: MultiComboboxOption[];
  selectedItems: MultiComboboxOption[];
}): MultiComboboxOption[] => {
  const label = inputValue.trim();
  const query = label.toLowerCase();
  const selectedIds = new Set(selectedItems.map((item) => item.id));

  const matches = options.filter(
    (option) => !selectedIds.has(option.id) && (option.label ?? "").toLowerCase().includes(query),
  );

  const alreadyExists = [...options, ...selectedItems].some(
    (option) => option.label?.toLowerCase() === query,
  );

  // Creating is an option like any other, so arrow keys and Enter reach it. It
  // goes last so that Enter still picks the first match.
  return create && label && !alreadyExists
    ? [...matches, { id: CREATE_OPTION_ID, label }]
    : matches;
};

const MultiCombobox = ({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  options,
  values,
  onChange,
  onInputChange,
  startOpen,
  placeholder = "Filter",
  create = false,
  id,
  inputClassName,
  disabled = false,
  maxDropdownHeight = 250,
  ref,
}: MultiComboboxProps) => {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = React.useState("");
  const [selectedItems, setSelectedItems] = React.useState(values ?? []);
  const [prevValues, setPrevValues] = React.useState(values);

  if (values !== prevValues) {
    setPrevValues(values);
    setSelectedItems(values ?? []);
  }

  const items = React.useMemo(
    () => getVisibleOptions({ create, inputValue, options, selectedItems }),
    [create, inputValue, options, selectedItems],
  );

  const updateInputValue = React.useCallback(
    (nextValue: string) => {
      setInputValue(nextValue);
      onInputChange?.(nextValue);
    },
    [onInputChange],
  );

  const { getSelectedItemProps, getDropdownProps, removeSelectedItem, addSelectedItem } =
    useMultipleSelection({
      itemToKey: (item) => item?.id,
      onStateChange(changes) {
        // Moving focus between chips is a state change too, but not a new value.
        if (!changes.selectedItems) {
          return;
        }

        const uniqueItems = uniqueById(changes.selectedItems);
        setSelectedItems(uniqueItems);
        onChange?.({ ...changes, selectedItems: uniqueItems });
      },
      selectedItems,
    });

  const {
    isOpen,
    getToggleButtonProps,
    getMenuProps,
    getInputProps,
    highlightedIndex,
    getItemProps,
    openMenu,
  } = useCombobox({
    defaultHighlightedIndex: 0,
    initialIsOpen: startOpen,
    inputValue,
    itemToString: (item) => item?.label ?? "",
    items,
    onStateChange({ selectedItem, type }) {
      if (
        selectedItem &&
        (type === useCombobox.stateChangeTypes.InputKeyDownEnter ||
          type === useCombobox.stateChangeTypes.ItemClick)
      ) {
        addSelectedItem(
          selectedItem.id === CREATE_OPTION_ID
            ? { id: toOptionId(selectedItem.label ?? ""), label: selectedItem.label }
            : selectedItem,
        );
        updateInputValue("");
      }
    },
    selectedItem: null,
    stateReducer: (state, { changes, type }) =>
      // Picking several in a row is the point, so a selection keeps the list open.
      type === useCombobox.stateChangeTypes.InputKeyDownEnter ||
      type === useCombobox.stateChangeTypes.ItemClick
        ? { ...changes, highlightedIndex: 0, isOpen: state.isOpen }
        : changes,
  });

  React.useImperativeHandle(ref, () => ({ clearInput: () => updateInputValue("") }), [
    updateInputValue,
  ]);

  const removeItem = (item: MultiComboboxOption) => {
    removeSelectedItem(item);
    inputRef.current?.focus();
  };

  return (
    <Popover open={isOpen}>
      <PopoverAnchor
        className={cn(
          "flex min-h-[var(--field-height)] grow cursor-text rounded-[var(--field-radius)] border border-input bg-card bg-clip-border text-base shadow-input focus-within:border-ring focus-within:outline-hidden hover:border-input-hover",
          disabled && "cursor-not-allowed opacity-50 hover:border-input",
          inputClassName,
        )}
        data-disabled={disabled || undefined}
        data-slot="multi-combobox"
        onMouseDown={(event) => {
          // A click on the padding or between chips lands on the text input.
          if (!disabled && event.target === event.currentTarget) {
            event.preventDefault();
            inputRef.current?.focus();
          }
        }}
      >
        <div className="flex min-w-0 grow flex-wrap items-center gap-2 py-1 pl-3">
          {selectedItems.map((selectedItem, index) => (
            <Badge
              key={selectedItem.id ?? index}
              variant={selectedItem.variant}
              {...getSelectedItemProps({ index, selectedItem })}
              className="max-w-full focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="truncate">{selectedItem.label}</span>
              <button
                aria-label={`Remove ${selectedItem.label ?? "item"}`}
                className="relative -mr-1 inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-full outline-hidden after:absolute after:-inset-1 focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed"
                disabled={disabled}
                onClick={(event) => {
                  event.stopPropagation();
                  removeItem(selectedItem);
                }}
                type="button"
              >
                <CrossSmallIcon aria-hidden="true" className="size-3.5" />
              </button>
            </Badge>
          ))}
          <input
            className="min-w-24 flex-1 border-none bg-transparent outline-hidden placeholder:text-placeholder-foreground disabled:cursor-not-allowed"
            data-slot="multi-combobox-input"
            placeholder={selectedItems.length === 0 ? placeholder : ""}
            {...getInputProps(
              // oxlint-disable-next-line react/react-compiler -- Downshift takes the ref here and reads it only in handlers
              getDropdownProps({
                "aria-label": ariaLabel,
                // Downshift points this at a label it expects to render. Without
                // one, leave the name to `<label for>` or `aria-label`.
                "aria-labelledby": ariaLabelledBy,
                disabled,
                ...(id ? { id } : {}),
                onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                  updateInputValue(event.target.value),
                onClick: (event: React.MouseEvent<HTMLInputElement>) => {
                  // Downshift toggles on click; the focus that came with this
                  // click already opened the list, so a toggle would close it.
                  Object.assign(event.nativeEvent, { preventDownshiftDefault: true });
                  openMenu();
                },
                onFocus: openMenu,
                preventKeyAction: isOpen,
                ref: inputRef,
              }),
            )}
          />
        </div>
        <button
          className="flex shrink-0 cursor-pointer items-center rounded-[inherit] px-3 outline-hidden disabled:cursor-not-allowed"
          type="button"
          {...getToggleButtonProps({ "aria-label": "Show options", disabled })}
        >
          <ChevronDownIcon aria-hidden="true" className="size-4 opacity-50" />
        </button>
      </PopoverAnchor>

      <PopoverContent
        align="start"
        className="w-(--anchor-width) max-w-(--available-width) overflow-y-auto rounded-xl p-1"
        finalFocus={false}
        initialFocus={false}
        style={{ maxHeight: maxDropdownHeight }}
        {...getMenuProps(
          { "aria-label": ariaLabel ?? "Options", "aria-labelledby": ariaLabelledBy },
          { suppressRefError: true },
        )}
      >
        {items.map((item, index) => (
          <div
            className={cn(
              "cursor-pointer rounded-lg px-4 py-2",
              highlightedIndex === index && "bg-accent text-accent-foreground",
            )}
            key={item.id ?? index}
            {...getItemProps({ index, item })}
          >
            {item.id === CREATE_OPTION_ID ? `Create “${item.label}”` : item.label}
          </div>
        ))}

        {items.length === 0 ? (
          <div
            aria-disabled="true"
            aria-selected="false"
            className="cursor-default px-4 py-3 text-center text-muted-foreground"
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- `<option>` needs a `<select>`
            role="option"
          >
            No results
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  );
};

export { MultiCombobox };
