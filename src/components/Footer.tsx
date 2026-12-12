import { Info, Mail, BookOpen, ChevronDown, Globe, Star, Smartphone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-border/50 bg-muted/30">
      <div className="container max-w-lg mx-auto px-4 py-4">
        <details className="group">
          <summary className="flex items-center justify-between py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Info className="w-4 h-4" strokeWidth={2} />
              <span>O aplikaci / Autor</span>
            </div>
            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" strokeWidth={2} />
          </summary>
          <div className="space-y-4 pt-2 pb-4">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" strokeWidth={2} />
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Autor</span>
                <p className="text-sm text-foreground mt-0.5">
                  <a 
                    href="mailto:romanzdk@gmail.com" 
                    className="text-primary hover:underline"
                  >
                    romanzdk@gmail.com
                  </a>
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" strokeWidth={2} />
              <a href="https://romanzdk.com" className="text-sm text-primary hover:underline">
                romanzdk.com
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" strokeWidth={2} />
              <p className="text-sm text-foreground leading-relaxed">
                Na iPhonu si ji můžete dát na plochu jako aplikaci: v Safari Sdílet → Přidat na plochu.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" strokeWidth={2} />
              <div>
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">O aplikaci</span>
                <p className="text-sm text-foreground mt-0.5 leading-relaxed">
                  Tato aplikace obsahuje cviky specificky zaměřené na sedavé zaměstnání a úlevu krční a bederní páteře.
                </p>
              </div>
            </div>
            
            <div className="bg-muted/50 rounded-lg p-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Zdroje a metodika</span>
              <p className="text-sm text-foreground mt-1">
                Cviky byly sestaveny za pomoci ChatGPT a Gemini.
              </p>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              Aplikace nenahrazuje vyšetření ani radu lékaře či fyzioterapeuta. Při ostré bolesti, brnění
              nebo zhoršení potíží cvičení přerušte a poraďte se s odborníkem.
            </p>
          </div>
        </details>
        <a
          href="https://github.com/romanzdk/zada"
          target="_blank"
          rel="noopener"
          className="mt-2 inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Star className="h-4 w-4" aria-hidden="true" />
          Dát hvězdičku na GitHubu
        </a>
      </div>
    </footer>
  );
};

export default Footer;
