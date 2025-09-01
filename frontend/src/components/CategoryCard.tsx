import Image from 'next/image'
import Link from 'next/link'
import { Category } from '@/types'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link href={`/products/category/${category.id}`} className="block">
      <div className="card group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={category.image || '/placeholder-category.jpg'}
            alt={category.name}
            width={300}
            height={200}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300"></div>
        </div>
        
        <div className="p-4 text-center">
          <h3 className="font-semibold text-lg mb-2 group-hover:text-primary-600 transition-colors">
            {category.name}
          </h3>
          {category.description && (
            <p className="text-gray-600 text-sm mb-2 line-clamp-2">
              {category.description}
            </p>
          )}
          {category._count && (
            <span className="text-sm text-gray-500">
              {category._count.products} products
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
