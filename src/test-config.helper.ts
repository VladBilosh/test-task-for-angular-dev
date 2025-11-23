import { TestBed } from '@angular/core/testing';

type CompilerOptions = Partial<{
  providers: any[];
  useJit: boolean;
  preserveWhitespaces: boolean;
}>;
export type ConfigureFn = (testBed: typeof TestBed) => void;

export const configureTests = (configure: ConfigureFn, compilerOptions: CompilerOptions = {}) => {
  const compilerConfig: CompilerOptions = {
    ...compilerOptions,
  };

  const configuredTestBed = TestBed.configureTestingModule({
    ...compilerConfig,
  } as any);

  configure(configuredTestBed as any);

  return configuredTestBed.compileComponents().then(() => configuredTestBed);
};
