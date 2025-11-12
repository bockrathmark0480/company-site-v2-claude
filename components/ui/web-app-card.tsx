"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface WebAppCardProps {
  title: string;
  description: string;
  url: string;
  imageSrc?: string;
  category: string;
  features: string[];
}

export function WebAppCard({ title, description, url, imageSrc, category, features }: WebAppCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <Card
        className="card-hover group relative overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Gradient overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br from-secondary/10 via-accent/10 to-orange/10 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`} />

        <CardHeader className="relative">
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange/10 text-orange border border-orange/20">
              {category}
            </span>
            <span className="text-2xl">🚀</span>
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription className="text-base">{description}</CardDescription>
        </CardHeader>

        <CardContent className="relative">
          {/* Features list */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Features:</h4>
            <ul className="space-y-1">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-accent mt-0.5">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => setShowPreview(true)}
            >
              Preview
            </Button>
            <Button
              variant="gradient"
              size="sm"
              className="flex-1"
              onClick={() => window.open(url, "_blank")}
            >
              Launch App →
            </Button>
          </div>
        </CardContent>

        {/* Decorative corner */}
        <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary to-accent opacity-10 transform transition-transform duration-300 ${isHovered ? "scale-150 rotate-12" : "scale-100"}`} style={{ borderRadius: "0 0 0 100%" }} />
      </Card>

      {/* Preview Modal */}
      {showPreview && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowPreview(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-primary to-secondary p-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">{title} - Live Preview</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPreview(false)}
                className="text-white hover:bg-white/20"
              >
                ✕ Close
              </Button>
            </div>
            <iframe
              src={url}
              className="w-full h-full"
              title={title}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        </div>
      )}
    </>
  );
}
