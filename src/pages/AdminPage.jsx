import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, PlusCircle, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getContent, saveContent } from '@/lib/storage';
import { useToast } from '@/components/ui/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const AdminPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [content, setContent] = useState(null);

  useEffect(() => {
    const loadedContent = getContent();
    setContent(loadedContent);
  }, []);

  const handleSave = () => {
    saveContent(content);
    toast({
      title: "✅ Conteúdo salvo!",
      description: "Suas alterações foram salvas com sucesso.",
    });
  };

  const updateField = (section, index, field, value) => {
    setContent(prev => {
      const newContent = { ...prev };
      if (index !== null) {
        newContent[section][index][field] = value;
      } else {
        newContent[section][field] = value;
      }
      return newContent;
    });
  };
  
  const addPortfolioItem = () => {
    setContent(prev => ({
      ...prev,
      portfolio: [
        ...prev.portfolio,
        {
          title: 'Novo Projeto',
          description: 'Descrição do novo projeto.',
          category: 'Categoria',
          imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
          link: '#'
        }
      ]
    }));
  };

  const removePortfolioItem = (indexToRemove) => {
    setContent(prev => ({
      ...prev,
      portfolio: prev.portfolio.filter((_, index) => index !== indexToRemove)
    }));
  };


  if (!content) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
      </div>
    );
  }

  const adminTheme = "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900";
  const inputTheme = "bg-gray-700/50 border-gray-600 text-white focus:border-purple-500";
  const activeTabTheme = "data-[state=active]:bg-purple-600 data-[state=active]:text-white";
  
  return (
    <>
      <Helmet>
        <title>Admin - FyNext</title>
        <meta name="description" content="Painel administrativo da FyNext" />
      </Helmet>
      <div className={`min-h-screen p-6 ${adminTheme}`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <h1 className="text-3xl font-bold text-white">Painel Administrativo</h1>
            </div>
            <Button
              onClick={handleSave}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Salvar Alterações
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Tabs defaultValue="hero" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-black/20 border border-gray-700">
                {['hero', 'services', 'about', 'portfolio', 'contact'].map(tab => (
                   <TabsTrigger key={tab} value={tab} className={`capitalize ${activeTabTheme}`}>{tab}</TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="hero" className="bg-black/20 backdrop-blur-lg rounded-lg p-6 mt-4 border border-gray-700">
                <div className="space-y-4">
                  <div>
                    <Label className="text-white">Título</Label>
                    <Input value={content.hero.title} onChange={(e) => updateField('hero', null, 'title', e.target.value)} className={inputTheme} />
                  </div>
                  <div>
                    <Label className="text-white">Subtítulo</Label>
                    <Textarea value={content.hero.subtitle} onChange={(e) => updateField('hero', null, 'subtitle', e.target.value)} className={inputTheme} rows={3}/>
                  </div>
                  <div>
                    <Label className="text-white">Texto do Botão</Label>
                    <Input value={content.hero.ctaText} onChange={(e) => updateField('hero', null, 'ctaText', e.target.value)} className={inputTheme} />
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="services" className="bg-black/20 backdrop-blur-lg rounded-lg p-6 mt-4 border border-gray-700">
                <div className="space-y-6">
                  {content.services.map((service, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                      <h3 className="text-white font-semibold mb-3">Serviço {index + 1}</h3>
                      <div className="space-y-3">
                        <div><Label className="text-white">Título</Label><Input value={service.title} onChange={(e) => updateField('services', index, 'title', e.target.value)} className={inputTheme}/></div>
                        <div><Label className="text-white">Descrição</Label><Textarea value={service.description} onChange={(e) => updateField('services', index, 'description', e.target.value)} className={inputTheme} rows={2}/></div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="about" className="bg-black/20 backdrop-blur-lg rounded-lg p-6 mt-4 border border-gray-700">
                <div className="space-y-4">
                  <div><Label className="text-white">Título</Label><Input value={content.about.title} onChange={(e) => updateField('about', null, 'title', e.target.value)} className={inputTheme} /></div>
                  <div><Label className="text-white">Descrição</Label><Textarea value={content.about.description} onChange={(e) => updateField('about', null, 'description', e.target.value)} className={inputTheme} rows={6}/></div>
                </div>
              </TabsContent>
              
              <TabsContent value="portfolio" className="bg-black/20 backdrop-blur-lg rounded-lg p-6 mt-4 border border-gray-700">
                <div className="space-y-6">
                  {content.portfolio.map((item, index) => (
                    <div key={index} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-white font-semibold">Projeto {index + 1}</h3>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="destructive" size="icon"><Trash2 className="w-4 h-4" /></Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Essa ação não pode ser desfeita. Isso excluirá permanentemente este item do portfólio.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction onClick={() => removePortfolioItem(index)}>Excluir</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                      <div className="space-y-3">
                        <div><Label className="text-white">Título</Label><Input value={item.title} onChange={(e) => updateField('portfolio', index, 'title', e.target.value)} className={inputTheme}/></div>
                        <div><Label className="text-white">Descrição</Label><Textarea value={item.description} onChange={(e) => updateField('portfolio', index, 'description', e.target.value)} className={inputTheme} rows={2}/></div>
                        <div><Label className="text-white">Categoria</Label><Input value={item.category} onChange={(e) => updateField('portfolio', index, 'category', e.target.value)} className={inputTheme}/></div>
                        <div><Label className="text-white">URL da Imagem</Label><Input value={item.imageUrl} onChange={(e) => updateField('portfolio', index, 'imageUrl', e.target.value)} className={inputTheme}/></div>
                        <div><Label className="text-white">Link do Projeto</Label><Input value={item.link} onChange={(e) => updateField('portfolio', index, 'link', e.target.value)} className={inputTheme}/></div>
                      </div>
                    </div>
                  ))}
                  <Button onClick={addPortfolioItem} className="w-full bg-green-600 hover:bg-green-700"><PlusCircle className="w-4 h-4 mr-2" /> Adicionar Projeto</Button>
                </div>
              </TabsContent>

              <TabsContent value="contact" className="bg-black/20 backdrop-blur-lg rounded-lg p-6 mt-4 border border-gray-700">
                 <div className="space-y-4">
                  <div><Label className="text-white">Título</Label><Input value={content.contact.title} onChange={(e) => updateField('contact', null, 'title', e.target.value)} className={inputTheme}/></div>
                  <div><Label className="text-white">Descrição</Label><Textarea value={content.contact.description} onChange={(e) => updateField('contact', null, 'description', e.target.value)} className={inputTheme} rows={3}/></div>
                  <div><Label className="text-white">Email</Label><Input value={content.contact.email} onChange={(e) => updateField('contact', null, 'email', e.target.value)} className={inputTheme}/></div>
                  <div><Label className="text-white">Telefone</Label><Input value={content.contact.phone} onChange={(e) => updateField('contact', null, 'phone', e.target.value)} className={inputTheme}/></div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminPage;