import { Accordion, RadioGroup, VStack } from "@chakra-ui/react";
import { RouteColors } from "@shared/constants/color";
import type { GoogleRoute } from "@shared/types/google";
import RouteAccordion from "@components/RouteAccordion";

type TripDirectionsProps = {
  routes: GoogleRoute[];
  selectedRouteIndex: number;
  setSelectedRouteIndex: (routeIndex: number) => void;
};
const TripDirections = (props: TripDirectionsProps) => {
  const { routes, selectedRouteIndex, setSelectedRouteIndex } = props;

  return (
    <RadioGroup.Root
      value={String(selectedRouteIndex)}
      onValueChange={(event) => {
        if (event.value !== "") {
          setSelectedRouteIndex(Number(event.value));
        }
      }}
      width="100%"
    >
      <Accordion.Root
        id="route"
        collapsible
        variant="subtle"
        unmountOnExit
        size="lg"
        as={VStack}
        gap={2}
      >
        {routes.map((route, routeIndex) => (
          <RouteAccordion
            key={routeIndex}
            route={route}
            routeIndex={routeIndex}
            roadSignColor={RouteColors[routeIndex]}
          />
        ))}
      </Accordion.Root>
    </RadioGroup.Root>
  );
};

export default TripDirections;
