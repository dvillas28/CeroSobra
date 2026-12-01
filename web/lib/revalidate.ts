import { revalidatePath } from "next/cache"

/** After a change to the week: the owner's pages and every shared view. */
export function revalidateWeek() {
  revalidatePath("/week", "layout")
  revalidatePath("/h/[token]", "layout")
}
