variable "project_id" {
  description = "The GCP project ID to deploy into"
  type        = string
}

variable "region" {
  description = "The GCP region for the bucket"
  type        = string
  default     = "us-east1"
}

variable "domain" {
  description = "The site's domain, which is also the bucket name"
  type        = string
  default     = "zach.lysobey.com"
}
