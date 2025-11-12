terraform {
  required_providers {
    azurerm = {
      source = "hashicorp/azurerm"
      version = "4.9.0"
    }
  }
}

provider "azurerm" {
  resource_provider_registrations = "none"
  subscription_id = "495d3bb4-96c8-4b04-ac21-78a55b4a55e5"
  features {}
}

terraform {
  backend "azurerm" {
    resource_group_name   = "#{stateResourceGroup}#"
    storage_account_name  = "#{stateStorageName}#"
    container_name        = "#{stateStorageContainerName}#"
    key                   = "terraform.tfstate"
  }
}

module "applicationinsights" {
  source = "./application-insights"
}
