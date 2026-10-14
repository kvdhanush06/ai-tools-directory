/**
 * Ad placement names.
 *
 * Reserved slot names for possible future sponsorship. During this
 * development phase no ad units render, so these are only used to keep the
 * page layout stable and to type-check placement callers.
 */
export type AdSlotName =
  | 'HOME_TOP'
  | 'HOME_MID'
  | 'TOOLS_TOP'
  | 'TOOLS_BOTTOM'
  | 'CAT_TOP'
  | 'CAT_BOTTOM'
  | 'TOOL_TOP'
  | 'TOOL_INCONTENT'
  | 'TOOL_BOTTOM'
  | 'GUIDE_TOP'
  | 'GUIDE_BOTTOM';
