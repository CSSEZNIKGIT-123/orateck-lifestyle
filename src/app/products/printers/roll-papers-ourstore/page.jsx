'use client'

// pages/index.js
import { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

// --- Data ---
const filters = ['JOSH', 'TEJ', 'Dev', 'Shakti', 'Tejas', 'Rudra'];

// Printer data with supported rolls
const printerData = {
  'JOSH': {
    id: 'josh',
    name: 'JOSH',
    color: 'from-navy-700 to-navy-900',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle', link: 'https://amzn.in/d/0a3JeL2C' },
    ]
  },
  'TEJ': {
    id: 'tej',
    name: 'TEJ',
    color: 'from-navy-700 to-navy-800',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle', link: 'https://amzn.in/d/0a3JeL2C' },
    ]
  },
  'Dev': {
    id: 'dev',
    name: 'Dev',
    color: 'from-navy-800 to-navy-900',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle', link: 'https://amzn.in/d/0a3JeL2C' },
    ]
  },
  'Shakti': {
    id: 'shakti',
    name: 'Shakti',
    color: 'from-navy-700 to-navy-800',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle for Mini Printer Model MiniX, NanoX and Other Mini Thermal Printers', link: 'https://amzn.in/d/0a3JeL2C' },
      { id: '4x6-thermal-rolls', label: '4x6 Thermal Rolls, 400 labels per roll, Pack of 4', link: 'https://amzn.in/d/0aVEi3iW' }
    ]
  },
  'Tejas': {
    id: 'tejas',
    name: 'Tejas',
    color: 'from-navy-800 to-navy-900',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle for Mini Printer Model MiniX, NanoX and Other Mini Thermal Printers', link: 'https://amzn.in/d/0a3JeL2C' },
      { id: '4x6-thermal-rolls', label: '4x6 Thermal Rolls, 400 labels per roll, Pack of 4', link: 'https://amzn.in/d/0aVEi3iW' }
    ]
  },
  'Rudra': {
    id: 'rudra',
    name: 'Rudra',
    color: 'from-navy-900 to-navy-950',
    supportedRolls: [
      { id: '50x25-1250', label: '50mm x 25mm - 1250 Labels', link: 'https://amzn.in/d/045rqAgW' },
      { id: '25x15-2500', label: 'Waterproof 25mm x 15mm - 2500 Labels', link: 'https://amzn.in/d/00Yi9C8X' },
      { id: '50x15-1250', label: 'Water Proof - 50x15 mm - 1250 Labels', link: 'https://amzn.in/d/0hHqP8SQ' },
      { id: '50x15-2000', label: '50mm x 15mm - 2000 Labels', link: 'https://amzn.in/d/09OfaJBO' },
      { id: '50x30-1000', label: '50mm x 30mm - 1000 Labels', link: 'https://amzn.in/d/0gJrxDuq' },
      { id: '50x50-750', label: '50x50 mm - 750 Labels', link: 'https://amzn.in/d/0bAiJGkc' },
      { id: 'silver-50x30-1250', label: 'Silver Waterproof 50x30 - 1250 Labels', link: 'https://amzn.in/d/05gw6YFL' },
      { id: '50x75-450', label: '50x75 mm - 450 Labels', link: 'https://amzn.in/d/05Jmzn4V' },
      { id: '50x50-waterproof-750', label: 'Water Proof - 50x50 mm - 750 Labels', link: 'https://amzn.in/d/00VRuKJl' },
      { id: 'silver-50x75-500', label: 'Silver Waterproof 50x75 - 500 Labels', link: 'https://amzn.in/d/0751SvV3' },
      { id: '50-diameter-500', label: 'Water Proof - 50 mm Diameter - 500 Labels', link: 'https://amzn.in/d/0hq7WwKi' },
      { id: 'cable-750', label: 'Cable - 750 Labels', link: 'https://amzn.in/d/07nrAyJp' },
      { id: 'jewellery-750', label: 'Jewellery - 750 Labels', link: 'https://amzn.in/d/0cDSg8ru' },
      { id: 'yellow-50x50-150', label: 'Yellow - 50x50mm - 150 labels', link: 'https://amzn.to/3QYAWgr' },
      { id: 'green-50x50-150', label: 'Green - 50x50mm - 150 labels', link: 'https://link.amazon/B08ECMqTe' },
      { id: 'blue-50x50-150', label: 'Blue - 50x50mm - 150 labels', link: 'https://amzn.to/4ff2MhE' },
      { id: 'pink-50x50-250', label: 'Pink - 50x50mm - 250 labels', link: 'https://link.amazon/B09uTF0Iu' },
      { id: 'yellow-50x15-250', label: 'Yellow - 50x15mm - 250 labels', link: 'https://amzn.in/d/01UuuiUl' },
      { id: 'blue-50x15-250', label: 'Blue - 50x15mm - 250 labels', link: 'https://link.amazon/B04nK2SFU' },
      { id: 'red-50x15-250', label: 'Red - 50x15mm - 250 labels', link: 'https://link.amazon/B0hfoBhWt' },
      { id: 'yellow-50x25-250', label: 'Yellow - 50x25 mm - 250 labels', link: 'https://link.amazon/B0ggpzJL8' },
      { id: 'blue-50x25-250', label: 'Blue - 50x25mm - 250 labels', link: 'https://link.amazon/B0ielrhDc' },
      { id: 'red-50x25-250', label: 'Red - 50x25mm - 250 labels', link: 'https://amzn.in/d/03chONqu' },
      { id: 'white-sticky-5rolls', label: 'White-Sticky Continuous- 5 Rolls', link: 'https://amzn.in/d/05KerEw5' },
      { id: 'translucent-sticky-3rolls', label: 'Translucent-Sticky- 3 Rolls', link: 'https://amzn.in/d/09ilynRs' },
      { id: 'white-nonsticky-5rolls', label: 'White-NonSticky- 5 Rolls', link: 'https://amzn.in/d/019EOo0A' },
      { id: 'assorted-sticky-6roll', label: 'Assorted-Sticky-6Roll', link: 'https://amzn.in/d/0cbQHpZv' },
      { id: 'nonsticky-10roll', label: 'NonSticky-10Roll', link: 'https://amzn.in/d/03ph3VZq' },
      { id: 'white-sticky-10rolls', label: 'White-Sticky- 10 Rolls', link: 'https://amzn.in/d/00SXReBR' },
      { id: 'white-50x15-500', label: 'White- 50*15mm - 500 Labels', link: 'https://amzn.in/d/0gyhCgMs' },
      { id: 'white-50x25-500', label: 'White- 50*25mm - 500 Labels', link: 'https://amzn.in/d/0ikqSF1E' },
      { id: 'multicolor-50x30-450', label: 'Multicolor- 50*30mm - 450 Labels', link: 'https://amzn.in/d/0aPrgvHm' },
      { id: 'transparent-sticky-3rolls', label: 'Transparent-Sticky- 3 Rolls', link: 'https://amzn.in/d/0hFLWDGF' },
      { id: 'study-paper-5rolls', label: 'Study Paper - 5 Rolls', link: 'https://amzn.in/d/0iIuyOXi' },
      { id: 'seznik-bundle', label: 'SEZNIK Multi-Type Thermal Roll Paper Bundle for Mini Printer Model MiniX, NanoX and Other Mini Thermal Printers', link: 'https://amzn.in/d/0a3JeL2C' },
      { id: '4x6-thermal-rolls', label: '4x6 Thermal Rolls, 400 labels per roll, Pack of 4', link: 'https://amzn.in/d/0aVEi3iW' }
    ]
  }
};

// Generate all products from printer data
const generateProducts = () => {
  const products = [];

  // Generate products for each printer with their rolls
  Object.values(printerData).forEach(printer => {
    printer.supportedRolls.forEach(roll => {
      products.push({
        id: `${printer.id}-${roll.id}`,
        title: roll.label,
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        printerId: printer.id,
        printerName: printer.name,
        sizeId: roll.id,
        price: (Math.random() * 20 + 10).toFixed(2),
        color: printer.color,
        size: roll.label.split(' - ')[0] || roll.label,
        link: roll.link,
      });
    });
  });

  return products;
};

const rollPapers = generateProducts();

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(8);
  const [hoveredCard, setHoveredCard] = useState(null);
  const filterContainerRef = useRef(null);

  // Get filtered products
  const getFilteredPapers = () => {
    let filtered = rollPapers;

    if (selectedFilter !== 'All') {
      filtered = filtered.filter((paper) =>
        paper.printerName === selectedFilter
      );
    }

    if (searchQuery) {
      filtered = filtered.filter((paper) =>
        paper.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredPapers = getFilteredPapers();

  // Pagination
  const totalPages = Math.ceil(filteredPapers.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredPapers.slice(indexOfFirstItem, indexOfLastItem);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedFilter, searchQuery]);

  const getSizeColor = (sizeId) => {
    const colorMap = {
      'yellow-50x50-150': 'bg-yellow-400',
      'green-50x50-150': 'bg-green-500',
      'blue-50x50-150': 'bg-blue-500',
      'pink-50x50-250': 'bg-pink-400',
      'yellow-50x15-250': 'bg-yellow-400',
      'blue-50x15-250': 'bg-blue-500',
      'red-50x15-250': 'bg-red-500',
      'yellow-50x25-250': 'bg-yellow-400',
      'blue-50x25-250': 'bg-blue-500',
      'red-50x25-250': 'bg-red-500',
    };
    return colorMap[sizeId] || 'bg-gray-400';
  };

  const getFilterIcon = (filter) => {
    const icons = {
      'All': '🎯',
      'JOSH': '🖨️',
      'TEJ': '🖨️',
      'Dev': '🖨️',
      'Shakti': '🖨️',
      'Tejas': '🖨️',
      'Rudra': '🖨️'
    };
    return icons[filter] || '📄';
  };

  return (
    <div className="min-h-screen" style={{
      background: 'radial-gradient(1000px 420px at 110% -10%, rgba(186,230,253,.52), transparent 60%), radial-gradient(900px 420px at -10% -10%, rgba(224,242,254,.86), transparent 62%), linear-gradient(180deg, #f6fdff, #eaf8ff 55%, #d8f0fb)',
      backgroundAttachment: 'fixed'
    }}>
      <Head>
        <title>Roll Paper | Premium Label Solutions</title>
        <meta name="description" content="Premium quality roll paper for all your printing needs" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=yes" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header - Light blue business theme */}
      <header className="border-b sticky top-0 z-50" style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,.94), rgba(240,249,255,.74))',
        borderColor: 'rgba(14,116,144,.18)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 border overflow-hidden" style={{ borderColor: 'rgba(125,211,252,.50)' }}>
                <img
                  src="/images/sezniklogo.avif"
                  alt="Company Logo"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold" style={{ fontFamily: "'Inter', sans-serif", color: '#102a43' }}>
                  Roll Papers
                </h1>
                <p className="text-[10px] hidden xs:block" style={{ fontFamily: "'Inter', sans-serif", color: '#486986' }}>Premium Label Solutions</p>
              </div>
            </div>
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/918000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 sm:px-4 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105 whitespace-nowrap flex items-center gap-1 sm:gap-2"
              style={{
                background: '#25D366',
                color: '#ffffff'
              }}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Search + Filter Section */}
        <div className="mb-6">
          {/* Mobile: Search above filters */}
          <div className="sm:hidden">
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4"
            >
              <div className="relative max-w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-gray-900 w-full pl-12 pr-12 py-3 rounded-full border-2 transition-all outline-none shadow-sm bg-white"
                  style={{
                    borderColor: 'rgba(14,116,144,.18)',
                    focusBorderColor: '#0ea5e9'
                  }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>

            {/* Filter Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="flex flex-wrap gap-2 py-2 px-1">
                <button
                  onClick={() => setSelectedFilter('All')}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${selectedFilter === 'All'
                      ? 'text-white shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border'
                    }`}
                  style={{
                    background: selectedFilter === 'All' ? '#102a43' : 'white',
                    borderColor: selectedFilter === 'All' ? 'transparent' : 'rgba(14,116,144,.18)'
                  }}
                >
                  <span className="mr-1.5">🎯</span>
                  All
                </button>
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${selectedFilter === filter
                        ? 'text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border'
                      }`}
                    style={{
                      background: selectedFilter === filter ? '#102a43' : 'white',
                      borderColor: selectedFilter === filter ? 'transparent' : 'rgba(14,116,144,.18)'
                    }}
                  >
                    <span className="mr-1.5">{getFilterIcon(filter)}</span>
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Desktop: Search beside filters */}
          <div className="hidden sm:flex sm:items-center sm:gap-4">
            {/* Filter Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1"
            >
              <div className="flex flex-wrap gap-2 py-2">
                <button
                  onClick={() => setSelectedFilter('All')}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${selectedFilter === 'All'
                      ? 'text-white shadow-sm'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border'
                    }`}
                  style={{
                    background: selectedFilter === 'All' ? '#102a43' : 'white',
                    borderColor: selectedFilter === 'All' ? 'transparent' : 'rgba(14,116,144,.18)'
                  }}
                >
                  <span className="mr-1.5">🎯</span>
                  All
                </button>
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 whitespace-nowrap ${selectedFilter === filter
                        ? 'text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border'
                      }`}
                    style={{
                      background: selectedFilter === filter ? '#102a43' : 'white',
                      borderColor: selectedFilter === filter ? 'transparent' : 'rgba(14,116,144,.18)'
                    }}
                  >
                    <span className="mr-1.5">{getFilterIcon(filter)}</span>
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex-shrink-0 w-72 lg:w-96"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="text-gray-900 w-full pl-9 pr-9 py-2 rounded-full border-2 transition-all outline-none shadow-sm bg-white text-sm"
                  style={{ borderColor: 'rgba(14,116,144,.18)' }}
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: '#486986' }}>
            Showing <span className="font-semibold" style={{ color: '#102a43' }}>{filteredPapers.length}</span> products
          </p>
          <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: '#486986' }}>
            Page {currentPage} of {totalPages}
          </p>
        </div>

        {/* Products Grid */}
        {currentItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {currentItems.map((paper, index) => {
              const printerDataItem = Object.values(printerData).find(p => p.name === paper.printerName);
              const isHovered = hoveredCard === paper.id;
              const colorClass = getSizeColor(paper.sizeId);

              return (
                <motion.div
                  key={paper.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group"
                  onMouseEnter={() => setHoveredCard(paper.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border" style={{ borderColor: 'rgba(14,116,144,.18)' }}>
                    {/* Video - 9:16 Aspect Ratio */}
                    <div className="relative aspect-[9/16] bg-gradient-to-br from-gray-900 to-gray-800 overflow-hidden">
                      <video
                        src={paper.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                      {/* Printer Name - Top Left */}
                      <div className="absolute top-3 left-3">
                        <span className="inline-block px-3 py-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium rounded-full" style={{ fontFamily: "'Inter', sans-serif" }}>
                          {paper.printerName}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-2.5 sm:p-3 text-center">
                      <h3 className="text-[11px] sm:text-xs font-semibold text-gray-800 line-clamp-2 min-h-[30px] sm:min-h-[32px] leading-tight text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {paper.title}
                      </h3>

                      <p className="text-[10px] sm:text-[11px] text-gray-600 mt-1 font-medium line-clamp-1 text-center" style={{ fontFamily: "'Inter', sans-serif" }}>
                        {paper.size}
                      </p>

                      {/* Two Buttons */}
                      <div className="flex flex-col gap-1.5 sm:gap-2 mt-2">
                        {/* Amazon Buy Button */}
                        <a
                          href={paper.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full"
                        >
                          <div className="w-full rounded-xl border px-2 sm:px-3 py-1.5 sm:py-2 flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg" style={{
                            background: '#102a43',
                            borderColor: 'rgba(14,116,144,.3)'
                          }}>
                            <span className="text-white text-[6px] sm:text-[7px] md:text-[8px] lg:text-[9px] xl:text-[10px] font-semibold uppercase tracking-[0.06em] leading-none whitespace-nowrap">
                              BUY IT NOW AT
                            </span>
                            <img
                              src="/images/amazonlogo.png"
                              alt="Amazon"
                              loading="lazy"
                              className="h-4 sm:h-5 md:h-6 lg:h-7 w-auto flex-shrink-0 object-contain"
                              style={{
                                filter: "brightness(0) saturate(100%) invert(74%) sepia(93%) saturate(1873%) hue-rotate(357deg) brightness(101%) contrast(101%)",
                              }}
                            />
                          </div>
                        </a>

                        {/* Our Store Button */}
                        <a
                          href={`https://yourstore.com/product/${paper.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full"
                        >
                          <div className="w-full rounded-xl border px-2 sm:px-3 py-1.5 sm:py-2 flex items-center justify-center gap-1.5 sm:gap-2 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg" style={{
                            background: 'linear-gradient(135deg, #0ea5e9, #0369a1)',
                            borderColor: 'rgba(14,165,233,.3)'
                          }}>
                            <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                            <span className="text-white text-[8px] sm:text-[9px] md:text-[10px] lg:text-[11px] xl:text-[12px] font-semibold uppercase tracking-[0.06em] leading-none whitespace-nowrap">
                              Shop Now
                            </span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white rounded-2xl border" style={{ borderColor: 'rgba(14,116,144,.18)' }}
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Inter', sans-serif", color: '#102a43' }}>No products found</h3>
            <p className="text-gray-500" style={{ fontFamily: "'Inter', sans-serif" }}>
              Try adjusting your filters or search query
            </p>
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex justify-center items-center gap-2 mt-8"
          >
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-full bg-white border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              style={{ borderColor: 'rgba(14,116,144,.18)' }}
            >
              <ChevronLeft className="w-5 h-5" style={{ color: '#486986' }} />
            </button>

            <div className="flex gap-1.5">
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${currentPage === pageNum
                        ? 'text-white shadow-sm'
                        : 'bg-white border text-gray-600 hover:bg-gray-50'
                      }`}
                    style={{
                      background: currentPage === pageNum ? '#102a43' : 'white',
                      borderColor: currentPage === pageNum ? 'transparent' : 'rgba(14,116,144,.18)'
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-full bg-white border hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              style={{ borderColor: 'rgba(14,116,144,.18)' }}
            >
              <ChevronRight className="w-5 h-5" style={{ color: '#486986' }} />
            </button>
          </motion.div>
        )}
      </main>

      {/* Footer - SEZNIK Support Page Style */}
      <footer className="border-t mt-8" style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,.94), rgba(240,249,255,.74))',
        borderColor: 'rgba(14,116,144,.18)'
      }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Footer Content - 3 Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Column 1: Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 border" style={{ borderColor: 'rgba(125,211,252,.50)' }}>
                  <img
                    src="/images/sezniklogo.avif"
                    alt="Company Logo"
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-bold" style={{ fontFamily: "'Inter', sans-serif", color: '#102a43' }}>
                    Roll Papers
                  </h3>
                  <p className="text-xs" style={{ fontFamily: "'Inter', sans-serif", color: '#486986' }}>
                    Premium Label Solutions
                  </p>
                </div>
              </div>
              <p className="text-sm" style={{ fontFamily: "'Inter', sans-serif", color: '#486986', lineHeight: '1.6' }}>
                Your trusted source for high-quality thermal roll papers and label solutions for all printer models.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-sm font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif", color: '#102a43' }}>
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <li>
                  <a href="#" className="hover:underline" style={{ color: '#486986' }}>
                    All Products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline" style={{ color: '#486986' }}>
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline" style={{ color: '#486986' }}>
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:underline" style={{ color: '#486986' }}>
                    Special Offers
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h4 className="text-sm font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif", color: '#102a43' }}>
                Contact Us
              </h4>
              <ul className="space-y-3 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                <li>
                  <a
                    href="tel:+918237869618"
                    className="flex items-center gap-2 hover:underline"
                    style={{ color: '#486986' }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0369a1' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a2 2 0 011.824 1.18l.9 1.98a2 2 0 01-.586 2.416l-1.4 1.4a16 16 0 006.4 6.4l1.4-1.4a2 2 0 012.416-.586l1.98.9A2 2 0 0121 17.72V21a2 2 0 01-2 2 19 19 0 01-19-19z" />
                    </svg>
                    Call: 8237869618
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/918237869618"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:underline"
                    style={{ color: '#486986' }}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#25D366' }}>
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp: 8237869618
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:support@seznik.in"
                    className="flex items-center gap-2 hover:underline"
                    style={{ color: '#486986' }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#0369a1' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email: support@seznik.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t pt-6" style={{ borderColor: 'rgba(14,116,144,.12)' }}>
            <div className="text-center text-xs" style={{ fontFamily: "'Inter', sans-serif", color: '#486986', lineHeight: '1.8' }}>
              <p>© 2026 Roll Papers. All rights reserved.</p>
              <p className="mt-1" style={{ opacity: 0.7 }}>
                Premium quality thermal roll papers for all your printing needs.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .xs\\:block {
          display: none;
        }
        @media (min-width: 480px) {
          .xs\\:block {
            display: block;
          }
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        /* Footer link hover */
        footer a:hover {
          color: #0ea5e9 !important;
        }
      `}</style>
    </div>
  );
}