// For the functions that call themselves: lazy(() => f) is f, which may be defined later.
export const lazy = (getFunction) => (input) => getFunction()(input);
