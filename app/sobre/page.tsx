"use client"; // <--- Adicione isso na primeira linha

import React from 'react';
import Link from 'next/link';

export default function SobrePage() {
  return (
    <div className="container mt-5">
      <h1 className="text-success">Página Sobre</h1>
      <style jsx>{`
        h1 { font-weight: bold; }
      `}</style>
    </div>
  );
}