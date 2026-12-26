/**
 * Data attributes used by the visual editor runtime to locate and bind
 * real rendered DOM elements. Public visitors never load the editor runtime,
 * and components emit no attributes unless an editor binding is passed.
 */
export type CmsFieldKind = "text" | "textMultiline" | "richText" | "media" | "link" | "list";

export type CmsBinding = {
  sectionId: string;
  fieldPrefix?: string;
};

export type CmsDataAttributes = {
  "data-cms-section"?: string;
  "data-cms-section-type"?: string;
  "data-cms-section-label"?: string;
  "data-cms-section-id"?: string;
  "data-cms-field"?: string;
  "data-cms-field-kind"?: CmsFieldKind;
};

export function cmsSectionAttrs(
  cms: CmsBinding | undefined,
  type?: string,
  label?: string,
): CmsDataAttributes {
  if (!cms) return {};
  return {
    "data-cms-section": cms.sectionId,
    ...(type ? { "data-cms-section-type": type } : {}),
    ...(label ? { "data-cms-section-label": label } : {}),
  };
}

export function cmsFieldAttrs(
  cms: CmsBinding | undefined,
  field: string,
  kind: CmsFieldKind = "text",
): CmsDataAttributes {
  if (!cms) return {};
  const path = cms.fieldPrefix ? `${cms.fieldPrefix}.${field}` : field;
  return {
    "data-cms-section-id": cms.sectionId,
    "data-cms-field": path,
    "data-cms-field-kind": kind,
  };
}

export function cmsFieldPath(cms: CmsBinding | undefined, field: string): string {
  return cms?.fieldPrefix ? `${cms.fieldPrefix}.${field}` : field;
}
