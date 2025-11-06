resource "azurerm_application_insights" "app_insights" {
  name                = "#{appInsightsName}#"
  location            = "#{appRegion}#"
  resource_group_name = "#{appInsightsResourceGroupName}#"
  application_type    = "other"

  lifecycle {
    ignore_changes = [workspace_id]
  }
}

data "azurerm_key_vault" "keyvault" {
  name                = "#{keyVaultName}#"
  resource_group_name = "#{keyVaultResourceGroupName}#"
}

resource "azurerm_key_vault_secret" "appinsight_inskey" {
  name         = "#{appInsightsInstrumentationKeyName}#"
  value        = azurerm_application_insights.app_insights.instrumentation_key
  key_vault_id = data.azurerm_key_vault.keyvault.id
}