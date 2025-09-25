declare module "*.png" {
  const value: import("next/image").StaticImageData;
  export default content;
}

declare module "*.png?url" {
  const content: string;
  export default content;
}
