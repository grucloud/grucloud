import assert from "node:assert";
import { describe, it } from "node:test";
import {
  callProp,
  eq,
  every,
  filter,
  find,
  get,
  isEmpty,
  isIn,
  objOf,
  pipe,
  tap,
  unless,
} from "riocuru";
import { isPartOf } from "@grucloud/core/Common.js";
import { fetchImageIdFromDescription } from "../EC2Common.js";

const pinned = "Amazon Linux 2 LTS Arm64 AMI 2.0.20220606.1 arm64 HVM gp2";

const toImage = ({ version, ...image }) => ({
  Description: `Amazon Linux 2 LTS Arm64 AMI ${version} arm64 HVM gp2`,
  Owner: "amazon",
  ...image,
});

const newer = [
  { ImageId: "ami-3", version: "2.0.20250305.0", CreationDate: "2025-03-08" },
  { ImageId: "ami-4", version: "2.0.20260120.1", CreationDate: "2026-01-23" },
  { ImageId: "ami-2", version: "2.0.20230119.1", CreationDate: "2023-01-20" },
].map(toImage);

const x86 = {
  ImageId: "ami-x86",
  Description: "Amazon Linux 2 AMI 2.0.20260120.1 x86_64 HVM gp2",
  Owner: "amazon",
  CreationDate: "2026-01-24",
};

const pinnedImage = {
  ImageId: "ami-1",
  Description: pinned,
  Owner: "amazon",
  CreationDate: "2022-06-08",
};

const lookalike = {
  ImageId: "ami-lookalike",
  Description: pinned,
  Owner: "666666666666",
  CreationDate: "2026-12-01",
};

// '*' is the wildcard of the EC2 filters
const matches = (pattern) => (value) =>
  pipe(pattern, callProp("split", "*"), every(isPartOf(value)));

const describeImages =
  (images) =>
  ({ Filters, Owners, IncludeDeprecated }) =>
    pipe(
      tap(() => {
        assert(IncludeDeprecated);
      }),
      () => Promise.resolve(images),
      unless(() => isEmpty(Owners), filter(pipe(get("Owner"), isIn(Owners)))),
      filter(({ Description }) =>
        matches(
          pipe(
            () => Filters,
            find(eq(get("Name"), "description")),
            get("Values[0]")
          )()
        )(Description)
      ),
      objOf("Images")
    )();

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

const assertImage = ({ images, description = pinned, expected }) =>
  pipe(
    () => ({ Description: description }),
    fetchImageIdFromDescription({
      config: {},
      describeImages: describeImages(images),
    }),
    assertEqual(expected)
  );

describe("fetchImageIdFromDescription", () => {
  it(
    "the image with this description, even when there are newer ones",
    assertImage({ images: [...newer, x86, pinnedImage], expected: "ami-1" })
  );
  it(
    "the newest version for the same architecture once it is removed",
    assertImage({ images: [...newer, x86], expected: "ami-4" })
  );
  it(
    "the image of Amazon rather than the copy of somebody else",
    assertImage({ images: [lookalike, ...newer], expected: "ami-4" })
  );
  it(
    "the image of somebody else when it is the only one",
    assertImage({
      images: [{ ...lookalike, Description: "my image" }],
      description: "my image",
      expected: "ami-lookalike",
    })
  );
  it("the dates of Ubuntu", () =>
    assertImage({
      images: [
        {
          ImageId: "ami-ubuntu",
          Description:
            "Canonical, Ubuntu, 22.04 LTS, arm64 jammy image build on 2026-11-02",
          Owner: "099720109477",
          CreationDate: "2026-11-03",
        },
      ],
      description:
        "Canonical, Ubuntu, 22.04 LTS, arm64 jammy image build on 2023-09-19",
      expected: "ami-ubuntu",
    })());
  it("no image", () =>
    assert.rejects(
      assertImage({ images: [x86], expected: undefined }),
      /no ImageId for description Amazon Linux 2 LTS Arm64/
    ));
  it(
    "nothing to search without a description",
    pipe(
      () => undefined,
      fetchImageIdFromDescription({ config: {} }),
      assertEqual(undefined)
    )
  );
});
