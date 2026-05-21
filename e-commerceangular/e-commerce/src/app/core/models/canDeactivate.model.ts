export interface ICancomponentDeactivate {
  canDeactivate: () => boolean | Promise<boolean>;
}
