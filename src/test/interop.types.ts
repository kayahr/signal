/*
 * Copyright (C) 2026 Klaus Reimer
 * SPDX-License-Identifier: MIT
 */

import type { ObservableLike, Subscribable, SubscriberFunction, Unsubscribable } from "@kayahr/observable";
import type { Getter } from "../main/Getter.ts";
import type { DisposableGetter } from "../main/DisposableGetter.ts";
import { type ObservableToSignalOptions, type ToSignalOptions, toObservable, toSignal, toSubscriber } from "../main/interop.ts";

declare const getter: Getter<number>;
declare const subscribable: Subscribable<number>;
declare const promise: Promise<number>;

({
    equals: Object.is,
    initialValue: 0
}) satisfies ToSignalOptions<number, number>;

({
    requireSync: true
}) satisfies ObservableToSignalOptions<number>;

({
    // @ts-expect-error requireSync only belongs to ObservableToSignalOptions.
    requireSync: true
}) satisfies ToSignalOptions<number>;

const observable = toObservable(getter);
observable satisfies ObservableLike<number>;
toSubscriber(getter) satisfies SubscriberFunction<number>;

observable.subscribe(value => {
    value satisfies number;
}) satisfies Unsubscribable;

const maybeNumber = toSignal(subscribable) satisfies DisposableGetter<number | undefined>;
maybeNumber() satisfies number | undefined;

const maybeNumberWithOptions = toSignal(subscribable, {});
maybeNumberWithOptions() satisfies number | undefined;

const syncNumber = toSignal(subscribable, {
    requireSync: true
}) satisfies DisposableGetter<number>;
syncNumber() satisfies number;

const initialNumber = toSignal(subscribable, {
    initialValue: 1
}) satisfies DisposableGetter<number>;
initialNumber() satisfies number;

const initialUnion = toSignal(subscribable, {
    initialValue: "loading"
}) satisfies DisposableGetter<number | string>;
initialUnion() satisfies number | string;

const maybePromiseNumber = toSignal(promise) satisfies DisposableGetter<number | undefined>;
maybePromiseNumber() satisfies number | undefined;

const initialPromiseNumber = toSignal(promise, {
    initialValue: 1
}) satisfies DisposableGetter<number>;
initialPromiseNumber() satisfies number;

const initialPromiseUnion = toSignal(promise, {
    initialValue: "loading"
}) satisfies DisposableGetter<number | string>;
initialPromiseUnion() satisfies number | string;

// @ts-expect-error Without initialValue or requireSync the signal can yield undefined.
maybeNumber() satisfies number;

// @ts-expect-error Empty options do not guarantee a synchronous observable value.
maybeNumberWithOptions() satisfies number;

// @ts-expect-error requireSync and initialValue cannot be combined.
toSignal(subscribable, {
    requireSync: true,
    initialValue: 1
});

// @ts-expect-error Without initialValue a pending promise yields undefined.
maybePromiseNumber() satisfies number;

toSignal(promise, {
    // @ts-expect-error requireSync only applies to observables.
    requireSync: true
});
