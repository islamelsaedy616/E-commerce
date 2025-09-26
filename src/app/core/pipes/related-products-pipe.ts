import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'relatedProducts',
  standalone: true,
})
export class RelatedProductsPipe implements PipeTransform {
  transform(products: any[], categoryId: string): any[] {
    if (!Array.isArray(products) || !categoryId) return [];
    return products
      .filter((item) => item?.category?._id === categoryId)
      .slice(0, 5);
  }
}
