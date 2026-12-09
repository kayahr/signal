/*
 * Copyright (C) 2026 Klaus Reimer
 * SPDX-License-Identifier: MIT
 */

import type { Setter } from "../main/Setter.ts";
import { createSignal } from "../main/signal.ts";

interface Element {
    readonly nodeType: number;
}

interface CanvasElement extends Element {
    readonly canvas: true;
}

interface DivElement extends Element {
    readonly div: true;
}

const [ , setCanvas ] = createSignal<CanvasElement | null>(null);
const [ , setDiv ] = createSignal<DivElement | null>(null);
const [ , setElement ] = createSignal<Element | null>(null);

setCanvas({ canvas: true, nodeType: 1 });

setCanvas satisfies Setter<CanvasElement | null>;

// @ts-expect-error A canvas setter cannot receive arbitrary elements.
setCanvas satisfies Setter<Element | null>;

// @ts-expect-error A div setter cannot receive canvas elements.
setDiv satisfies Setter<CanvasElement | null>;

// @ts-expect-error An element setter can expose non-canvas values to an updater.
setElement satisfies Setter<CanvasElement | null>;
