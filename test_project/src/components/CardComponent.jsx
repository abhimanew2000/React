import { HoverButton,ColorButton,AnimatedButton,GradientButton } from "./buttons/ButtonComponents";


export const CardComponent = ({ component }) => (
  <div style={component.styles} className="mb-6 p-4 rounded shadow">
    <h2 className="font-bold mb-2">{component.title}</h2>
    <p>{component.content}</p>
    <div className="flex gap-2 mt-4">
      {component.buttons?.map((btn) => {
        const props = { onClick: () => alert(`${btn.label} clicked`), children: btn.label };
        switch (btn.type) {
          case "hover":
            return <HoverButton key={btn.label} {...props} />;
          case "color":
            return <ColorButton key={btn.label} {...props} />;
          case "animated":
            return <AnimatedButton key={btn.label} {...props} />;
          case "gradient":
            return <GradientButton key={btn.label} {...props} />;
          default:
            return <HoverButton key={btn.label} {...props} />;
        }
      })}
    </div>
  </div>
);