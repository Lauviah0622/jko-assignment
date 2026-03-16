import { rootRoute, indexRoute } from "./root";
import { donateRoute, charityRoute, projectRoute, saleRoute } from './donate';


export const routeTree = rootRoute.addChildren([
  indexRoute,
  donateRoute.addChildren([charityRoute, projectRoute, saleRoute]),
]);