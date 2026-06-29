<#
.SYNOPSIS
Example helper for example-m365-audit ops skill.

.DESCRIPTION
Customize this for tenant operations, runbooks, or automation.
#>

param(
    [string]$Tenant = "contoso.onmicrosoft.com"
)

Write-Host "Example ops script for example-m365-audit on tenant: $Tenant"
# Add your safe discovery or automation logic here.
# Always include impact explanation and WhatIf support for changes.