import assert from "node:assert";
import { eq, find, get, pipe } from "riocuru";
export default ({ stacks }) => {
  assert(stacks);
  const stack1 = pipe(stacks, find(eq(get("provider.name"), "mock-1")));
  assert(stack1);
  const { volume } = stack1.resources;
  assert(volume);
  return {
    name: "mock",
    onDeployed: {
      init: async () => {
        const volumeLive = await volume.getLive();
        assert(volumeLive);

        return {
          volumeLive,
        };
      },
      actions: [
        {
          name: "Volume test",
          command: async ({ volumeLive }) => {
            assert(true);
          },
        },
      ],
    },
    onDestroyed: {
      init: async () => {},
      actions: [
        {
          name: "Check Ping KO",
          command: async () => {},
        },
      ],
    },
  };
};
