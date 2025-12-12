import { Provider } from "react-redux";
import { createStore } from "redux";

export const actionTypes = {
  AREA_ADD: "area/add",
  AREA_DELETE: "area/delete",
  AREA_ROLLBACK: "area/rollback",
  AREA_CLEAN: "area/clean",
  BEFORE_SET: "before/set",
};

const reduxReducers = (store = { area: [], beforeChecked: [] }, action) => {
  const type = action.type;
  const payload = action.payload;

  if (type === actionTypes.AREA_ADD) {
    if (store.area.length < 3) {
      return { ...store, area: [...store.area, payload] };
    } else {
      alert("최대 3개까지만 선택 가능합니다.");
    }
  } else if (type === actionTypes.AREA_DELETE) {
    return {
      ...store,
      area: store.area.filter((city) => city.id !== payload.id),
    };
  } else if (type === actionTypes.AREA_ROLLBACK) {
    return { ...store, area: payload };
  } else if (type === actionTypes.AREA_CLEAN) {
    return { ...store, area: [], beforeChecked: [] };
  } else if (type === actionTypes.BEFORE_SET) {
    return { ...store, beforeChecked: payload };
  }

  return store;
};

export default function ReduxProvider({ children }) {
  const store = createStore(reduxReducers);
  return <Provider store={store}>{children}</Provider>;
}
