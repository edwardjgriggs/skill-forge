<#
.SYNOPSIS
Example helper for {{name}} ops skill.

.DESCRIPTION
Customize this for tenant operations, runbooks, or automation.
#>

param(
    [string]$Tenant = "contoso.onmicrosoft.com"
)

Write-Host "Example ops script for {{name}} on tenant: $Tenant"
# Add your safe discovery or automation logic here.
# Always include impact explanation and WhatIf support for changes.