// biome-ignore lint/correctness/noUnusedImports: Leaving this out makes it crash in some environments
import * as React from "react";

import { isArray } from "@/utils/helpers";

let createReactDOMStyle: ((style: Record<string, any>) => Record<string, any>) | undefined;
try {
    createReactDOMStyle = require("react-native-web/dist/exports/StyleSheet/compiler/createReactDOMStyle").default;
} catch {}

function flattenStyles<T>(styles: T | T[]): T {
    const flattened = isArray(styles) ? Object.assign({}, ...styles.filter(Boolean)) : styles;
    return flattened && createReactDOMStyle ? (createReactDOMStyle(flattened) as T) : flattened;
}
export const StyleSheet = {
    create: <T extends Record<string, any>>(styles: T): T => styles,
    flatten: (style: any): any => flattenStyles(style),
};
