import { AnyAction } from "redux";
export interface AsyncState<T> {
  data: T;
  loading: boolean;
  error: string | null;
}
export type Thunk<ReturnType = void> = (
  dispatch: (a: AnyAction) => void,
  getState: () => unknown
) => ReturnType;
