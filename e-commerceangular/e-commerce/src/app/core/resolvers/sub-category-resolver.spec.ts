import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { subCategoryResolver } from './sub-category-resolver';

describe('subCategoryResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => subCategoryResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
