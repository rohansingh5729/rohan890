'ise client'

import mongoose from 'mongoose';
import Product from '../../../../models/lens';
import dbConnect from '../../../../lib/dbcollection';
import { getFallbackProductById } from '../../../../lib/fallbackProducts';

export async function GET(request, { params }) {
  const { id } = await params;

  if (!id) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Product ID is required'
    }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Invalid product ID'
    }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    await dbConnect();
    const product = await Product.findById(id);

    if (product) {
      return new Response(JSON.stringify({
        success: true,
        product
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const fallbackProduct = getFallbackProductById(id);
    if (fallbackProduct) {
      return new Response(JSON.stringify({
        success: true,
        product: fallbackProduct
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({
      success: false,
      error: 'Product not found'
    }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });

    return new Response(JSON.stringify({ 
      success: true, 
      product 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}