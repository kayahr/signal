/*
 * Copyright (C) 2026 Klaus Reimer
 * SPDX-License-Identifier: MIT
 */

import type { Getter } from "../main/Getter.ts";
import { type CreateResourceOptions, type Resource, type ResourceLoader, ResourceStatus, createResource } from "../main/resource.ts";

declare const source: Getter<number>;

((value, abortSignal) => {
    value satisfies number;
    abortSignal satisfies AbortSignal;
    return value.toString();
}) satisfies ResourceLoader<number, string>;

const [ maybeValue, resource ] = createResource(source, value => value.toString());
maybeValue() satisfies string | undefined;
resource satisfies Resource;
resource.status() satisfies ResourceStatus;
ResourceStatus.Failed satisfies ResourceStatus;

const [ initialValue ] = createResource(source, value => value.toString(), {
    initialValue: "loading"
});
initialValue() satisfies string;

const [ unionValue ] = createResource(source, value => value.toString(), {
    initialValue: 0
});
unionValue() satisfies string | number;

({
    initialValue: 0
}) satisfies CreateResourceOptions<string, number>;

({
    skip: value => value > 0
}) satisfies CreateResourceOptions<string, never, number>;

// @ts-expect-error Without an initial value the resource getter can yield undefined.
maybeValue() satisfies string;

createResource<number, string, number>(source, value => value.toString(), {
    // @ts-expect-error The initial value type must match the explicit initial type parameter.
    initialValue: true
});
