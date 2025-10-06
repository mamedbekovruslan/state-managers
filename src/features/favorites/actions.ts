import { ContactDto } from "src/types/dto/ContactDto";
import { FAVORITES_TOGGLE } from "./actionTypes";
export const favoritesToggle = (id: ContactDto["id"]) => ({
  type: FAVORITES_TOGGLE,
  payload: id,
});
