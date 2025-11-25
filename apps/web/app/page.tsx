import { Comp } from "@repo/ui/components/comp"
import { Button } from "@repo/ui/components/ui/button"

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-between min-h-screen p-24">
      <p className="fixed top-0 left-0 flex justify-center w-full px-4 pt-8 pb-6 border backdrop-blur-2xl border-neutral-800 from-inherit lg:static lg:w-auto lg:rounded-xl lg:p-4">
        examples/turbo-repo-with-tailwind-and-shadcn -&nbsp;
        <code className="font-mono font-bold">web</code>
      </p>
      <Button>
        click me
      </Button>
      <Comp />
    </main>
  );
}
