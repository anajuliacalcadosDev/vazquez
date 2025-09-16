import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Zap, Truck, Shield, ArrowRight, ExternalLink, ShoppingBag } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Vazquez Logo" width={60} height={40} />
            <h1 className="text-2xl font-bold text-foreground">Vazquez</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="hover:text-primary transition-colors">
              Infantil
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Juvenil
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Promoção
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Lançamentos
            </a>
          </nav>
          <Button className="bg-primary hover:bg-primary/80">Comprar Agora</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
        <div className="container mx-auto text-center relative z-10">
          <Badge className="mb-6 text-lg px-4 py-2 neon-text bg-transparent text-foreground">
            🔥 Nova Coleção Chegou
          </Badge>
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            <span className="text-primary neon-text">PISE</span> <span className="text-secondary neon-text">COM</span>{" "}
            <span className="text-accent neon-text">ESTILO</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Os tênis mais frescos para a nova geração. Designs ousados, conforto máximo e estilo urbano.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/80 text-lg px-8 py-4">
              Infantil <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 py-4 bg-transparent"
            >
              Juvenil <Zap className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            <span className="text-accent neon-text">Tênis</span> em Destaque
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Neon Runner",
                price: "R$ 299",
                image: "/colorful-neon-running-shoe-for-kids.jpg",
                badge: "QUENTE",
                color: "primary",
              },
              {
                name: "Street Glow",
                price: "R$ 329",
                image: "/glowing-street-style-sneaker-for-teens.jpg",
                badge: "NOVO",
                color: "secondary",
              },
              {
                name: "Cyber Step",
                price: "R$ 369",
                image: "/futuristic-cyber-style-shoe-with-led-lights.jpg",
                badge: "LIMITADO",
                color: "accent",
              },
            ].map((product, index) => (
              <Card
                key={index}
                className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105 group"
              >
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={300}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <Badge
                      className={`absolute top-2 right-2 ${
                        product.color === "primary"
                          ? "bg-primary text-primary-foreground"
                          : product.color === "secondary"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-accent text-accent-foreground"
                      } neon-text`}
                    >
                      {product.badge}
                    </Badge>
                  </div>
                  <h4 className="text-xl font-bold mb-2">{product.name}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{product.price}</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-primary hover:bg-primary/80">Adicionar ao Carrinho</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            Por que <span className="neon-text text-accent">Escolher</span> a Vazquez?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="h-12 w-12 text-primary" />,
                title: "Super Rápido",
                description: "Entrega rápida para você arrasar no estilo o quanto antes",
              },
              {
                icon: <Shield className="h-12 w-12 text-secondary" />,
                title: "Qualidade Garantida",
                description: "Materiais premium feitos para durar em todas as aventuras",
              },
              {
                icon: <Truck className="h-12 w-12 text-accent" />,
                title: "Frete Grátis",
                description: "Entrega gratuita em pedidos acima de R$ 250. Sem taxas ocultas!",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-card border-border/50 text-center p-8 hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-0">
                  <div className="mb-4 flex justify-center">{feature.icon}</div>
                  <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                  <p className="text-muted-foreground text-pretty">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Store Partners Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
        <div className="container mx-auto">
          <h3 className="text-4xl font-bold text-center mb-6">
            Encontre Nossos <span className="neon-text text-accent">Produtos</span> Também Em
          </h3>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto text-pretty">
            Compre com facilidade nas suas plataformas favoritas. Mesma qualidade, mais opções!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Shopee Card */}
            <Card className="bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-4">
                    <ShoppingBag className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Shopee</h4>
                  <p className="text-muted-foreground text-pretty">
                    Aproveite as promoções exclusivas e frete grátis na maior plataforma de e-commerce do Brasil
                  </p>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Visitar na Shopee <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Mercado Livre Card */}
            <Card className="bg-card border-border/50 hover:border-accent/50 transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 to-blue-500 rounded-2xl flex items-center justify-center mb-4">
                    <ShoppingBag className="h-10 w-10 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Mercado Livre</h4>
                  <p className="text-muted-foreground text-pretty">
                    A maior plataforma de vendas online da América Latina com entrega rápida e segura
                  </p>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-yellow-400 to-blue-500 hover:from-yellow-500 hover:to-blue-600 text-white"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Visitar no Mercado Livre <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Shein Card */}
            <Card className="bg-card border-border/50 hover:border-secondary/50 transition-all duration-300 hover:scale-105 group">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-purple-500 rounded-2xl flex items-center justify-center mb-4">
                    <Star className="h-10 w-10 text-white fill-white" />
                  </div>
                  <h4 className="text-2xl font-bold mb-2">Shein</h4>
                  <p className="text-muted-foreground text-pretty">
                    Descubra os últimos lançamentos e tendências da moda jovem com preços incríveis
                  </p>
                </div>
                <Button
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                  asChild
                >
                  <a href="#" target="_blank" rel="noopener noreferrer">
                    Visitar na Shein <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20"></div>
        <div className="container mx-auto text-center relative z-10">
          <h3 className="text-5xl font-bold mb-6">
            Pronto para <span className="neon-text text-accent">Elevar</span> Seu Estilo?
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            Junte-se a milhares de crianças e jovens que já elevaram seu jogo de tênis. Não fique para trás!
          </p>
          <Button size="lg" className="bg-accent hover:bg-accent/80 text-accent-foreground text-xl px-12 py-6">
            Começar a Comprar Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image src="/images/logo.png" alt="Vazquez Logo" width={40} height={30} />
                <h4 className="text-xl font-bold text-primary">Vazquez</h4>
              </div>
              <p className="text-muted-foreground text-pretty">
                O destino definitivo para calçados juvenis. Pise no seu futuro com estilo.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-secondary">Comprar</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Tênis Infantil
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Tênis Juvenil
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Lançamentos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Promoção
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-secondary">Suporte</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Guia de Tamanhos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Trocas e Devoluções
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Entrega
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4 text-secondary">Conecte-se</h5>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    TikTok
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Discord
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/50 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 Vazquez. Todos os direitos reservados. Pise rumo à grandeza.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
