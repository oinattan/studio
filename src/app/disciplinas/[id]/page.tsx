import { disciplines, projects } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return disciplines.map((discipline) => ({
    id: discipline.id,
  }));
}

export default function DisciplineDetailPage({ params }: { params: { id: string } }) {
  const discipline = disciplines.find((d) => d.id === params.id);
  
  if (!discipline) {
    notFound();
  }

  const disciplineProjects = projects.filter((p) => p.disciplineId === discipline.id);

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <header className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Voltar para todas as disciplinas
        </Link>
        <div className="flex items-center gap-4">
          <discipline.Icon className="h-16 w-16 text-primary" />
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl font-headline">
              {discipline.name}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">{discipline.description}</p>
          </div>
        </div>
      </header>

      <Separator className="my-8" />

      <section>
        <h2 className="text-3xl font-bold tracking-tight mb-6 font-headline">
          Projetos Desenvolvidos
        </h2>
        {disciplineProjects.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {disciplineProjects.map((project) => (
              <Card key={project.id} className="flex flex-col overflow-hidden transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden">
                    <Image
                      src={project.previewImage}
                      alt={`Preview do projeto ${project.name}`}
                      width={600}
                      height={400}
                      data-ai-hint={project.aiHint}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </CardContent>
                <div className="flex flex-col flex-grow p-6">
                  <CardHeader className="p-0 mb-2">
                    <CardTitle>{project.name}</CardTitle>
                  </CardHeader>
                  <CardDescription className="flex-grow">{project.description}</CardDescription>
                  <CardFooter className="p-0 pt-6">
                    <Button asChild className="w-full">
                      <a href={project.accessLink} target="_blank" rel="noopener noreferrer">
                        Acessar Projeto
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border-2 border-dashed rounded-lg">
            <p className="text-muted-foreground">Nenhum projeto cadastrado para esta disciplina ainda.</p>
          </div>
        )}
      </section>
    </div>
  );
}
