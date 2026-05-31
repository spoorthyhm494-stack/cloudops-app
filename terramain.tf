provider "aws" {
  region = "ap-south-1"
}

resource "aws_s3_bucket" "cloudops_bucket" {
  bucket = "cloudops-spoorthi-2026"
}
