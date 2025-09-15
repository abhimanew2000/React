import FormGrid from "./FormGrid"
import { TableComponent } from "./TableComponent";
import { CardComponent } from "./CardComponent";

export const FormComponent = ({ component }) => {
  switch (component.type) {
    case "grid":
      return <FormGrid component={component} />;
    case "table":
      return <TableComponent component={component} />;
    case "card":
      return <CardComponent component={component} />;
    default:
      return <div>Unsupported component type: {component.type}</div>;
  }
};
