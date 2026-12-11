#!/usr/bin/env -S bun

import type { Keys } from './types'

const keys: Keys = {
  screenshotMode: "full",
  modTabMode: "alternative",
  singleTapMod: false,
  titleBarEnabled: false,
  keyboardNative: false,
}



















const key = process.argv[2] ?? ""

console.log(
  Object.hasOwn(keys, key) ? keys[key as keyof typeof keys] : "fake"
)
