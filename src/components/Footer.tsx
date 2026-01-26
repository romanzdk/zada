import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Info, Mail, BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-border/50 bg-muted/30">
      <div className="container max-w-lg mx-auto px-4 py-4">
        <Accordion type="single" collapsible>
          <AccordionItem value="about" className="border-none">
            <AccordionTrigger className="py-3 hover:no-underline">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Info className="w-4 h-4" strokeWidth={2} />
                <span>O aplikaci / Autor</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-4 pt-2 pb-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-muted-foreground mt-0.5" strokeWidth={2} />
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
                
                <div className="flex items-start gap-3">
                  <BookOpen className="w-4 h-4 text-muted-foreground mt-0.5" strokeWidth={2} />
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
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </footer>
  );
};

export default Footer;
