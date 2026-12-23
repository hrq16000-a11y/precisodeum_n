import { lazy as reactLazy, type ComponentType } from "react";
import { importWithRetry } from "@/lib/lazyWithRetry";

type LazyModule<T extends ComponentType<any>> = { default: T };
export const lazy = <T extends ComponentType<any>>(importer: () => Promise<LazyModule<T>>) =>
  reactLazy(() => importWithRetry(importer));
