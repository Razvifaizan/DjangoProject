from django.shortcuts import render
from .models import Product

def home(request):
    # Get search query from URL
    query = request.GET.get('q')  # 'q' will be the input name in the search box

    if query:
        # Filter products by name (case-insensitive)
        products = Product.objects.filter(name__icontains=query)
    else:
        # Show all products if no search query
        products = Product.objects.all()

    context = {
        'products': products,
        'query': query  # Optional: to show the search term back in input
    }

    return render(request, "shop/home.html", context)
