export type AnimCategory = 'buttons' | 'hover' | 'active' | 'cursors' | 'motion';

export type AnimLayout = 'compact' | 'standard' | 'wide' | 'tall' | 'featured';

export interface AnimNode {
  tag:
    | 'button'
    | 'div'
    | 'span'
    | 'small'
    | 'i'
    | 'label'
    | 'input'
    | 'details'
    | 'summary'
    | 'p'
    | 'form'
    | 'textarea';
  className?: string;
  type?: string;
  name?: string;
  placeholder?: string;
  defaultChecked?: boolean;
  defaultValue?: string;
  text?: string;
  children?: AnimNode[];
}

export interface RawAnimSpec {
  title: string;
  category: AnimCategory;
  trigger: string;
  darkStage?: boolean;
  layout?: AnimLayout;
  node: AnimNode;
  css: (c: string, k: string) => string;
}

export interface HtmlAnimationItem {
  id: string;
  num: number;
  title: string;
  category: AnimCategory;
  trigger: string;
  darkStage?: boolean;
  layout: AnimLayout;
  node: AnimNode;
  html: string;
  css: string;
}
