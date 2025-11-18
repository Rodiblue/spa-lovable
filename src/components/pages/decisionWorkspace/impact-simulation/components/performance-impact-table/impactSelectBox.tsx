import { SelectBox } from '../../../../../templates/selectBox/selectBox';
import { _t } from '../../../../../../localization';

interface ImpactSelectBoxProps<T> {
  elements: T[];
  getValue: (element: T) => string | number;
  getLabel: (element: T) => string;
  onChange: (element: T) => void;
  selectedValue?: T | null;
  label?: string;
  disabled?: boolean;
}

export const ImpactSelectBox = <T,>(props: ImpactSelectBoxProps<T>) => {
  return (
    <SelectBox
      elements={props.elements}
      getValue={props.getValue}
      getLabel={props.getLabel}
      onChange={props.onChange}
      selectedValue={props.selectedValue}
      placeholder={_t('select_tab')}
      label={props.label}
      disabled={props.disabled}
    />
  );
};