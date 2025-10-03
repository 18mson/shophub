import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ApiService } from '@/lib/api';
import { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart, ChevronRight } from 'lucide-react';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  const products = await ApiService.getAllProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  try {
    const product = await ApiService.getProduct(params.id);
    return {
      title: `${product.title} - ShopHub`,
      description: product.description,
      openGraph: {
        title: product.title,
        description: product.description,
        images: [product.image],
      },
    };
  } catch {
    return {
      title: 'Product Not Found - ShopHub',
    };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  let product: Product;

  try {
    product = await ApiService.getProduct(params.id);
  } catch {
    notFound();
  }

  return (
    <div className="container px-4 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-8">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          Home
        </Link>
        <ChevronRight className="h-4 w-4" />
        <Link
          href={`/category/${product.category}`}
          className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors capitalize"
        >
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900 dark:text-gray-100 font-medium truncate">
          {product.title}
        </span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-8"
            priority
          />
        </div>

        <div className="flex flex-col">
          <Badge variant="secondary" className="w-fit mb-4 capitalize">
            {product.category}
          </Badge>

          <h1 className="text-3xl lg:text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.round(product.rating.rate)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300 dark:text-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-lg font-semibold">{product.rating.rate}</span>
            <span className="text-gray-600 dark:text-gray-400">
              ({product.rating.count} reviews)
            </span>
          </div>

          <div className="mb-8">
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <Card className="mb-8">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-3">Product Description</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {product.description}
              </p>
            </CardContent>
          </Card>

          <Button size="lg" className="w-full sm:w-auto gap-2">
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
