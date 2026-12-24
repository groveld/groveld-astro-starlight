import type { APIRoute, GetStaticPaths } from "astro";
import { feed } from "../../feed";
import { laden } from "../../laden";

export const getStaticPaths = (() =>
  laden.map((lade) => ({ params: { map: lade.map }, props: { lade } }))) satisfies GetStaticPaths;

export const GET: APIRoute = (context) => feed(context, context.props.lade);
