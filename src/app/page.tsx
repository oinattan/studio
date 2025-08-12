import { disciplines } from '@/lib/data';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12 lg:p-24">
      <div className="z-10 w-full max-w-5xl items-center justify-between text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
          Coursefolio
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Um dashboard para catalogar suas disciplinas e exibir seus projetos.
        </p>
      </div>

      <div className="mt-12 grid w-full max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {disciplines.map((discipline) => (
          <Link href={`/disciplinas/${discipline.id}`} key={discipline.id} className="group">
            <Card className="h-full transform-gpu transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1 hover:border-primary">
              <CardHeader className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <discipline.Icon className="h-10 w-10 text-primary" />
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <CardTitle className="text-xl font-bold">{discipline.name}</CardTitle>
                <CardDescription className="flex-grow pt-2">{discipline.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
