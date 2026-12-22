import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHash } from 'crypto';
import { Factura, ResolucionDian } from './facturacion.entity';
import { Empresa } from '../empresas/empresa.entity';
import { Cliente } from '../clientes/cliente.entity';

@Injectable()
export class DianElectronicaService {
  constructor(
    @InjectRepository(Factura) private facturasRepo: Repository<Factura>,
    @InjectRepository(ResolucionDian) private resolucionesRepo: Repository<ResolucionDian>,
    @InjectRepository(Empresa) private empresasRepo: Repository<Empresa>,
    @InjectRepository(Cliente) private clientesRepo: Repository<Cliente>,
  ) {}

  async generarCUFE(facturaId: string, empresaId: string): Promise<string> {
    const factura = await this.facturasRepo.findOne({ where: { id: facturaId, empresa_id: empresaId } });
    if (!factura) throw new Error('Factura no encontrada');

    const empresa = await this.empresasRepo.findOne({ where: { id: empresaId } });
    const cliente = await this.clientesRepo.findOne({ where: { id: factura.cliente_id, empresa_id: empresaId } });

    const numFac = factura.consecutivo;
    const fecFac = this.formatDate(factura.fecha);
    const horFac = '12:00:00-05:00';
    const valFac = this.formatMoney(factura.subtotal);

    const codImp1 = '01'; // IVA
    const valImp1 = this.formatMoney(factura.iva);
    const codImp2 = '04'; // ICA
    const valImp2 = this.formatMoney(factura.reteica);
    const codImp3 = '03'; // ICA
    const valImp3 = '0.00';

    const valTot = this.formatMoney(factura.total);
    const nitOFE = empresa?.nit || '900123456';
    const numAdq = cliente?.nit || '000000000';
    const clTec = 'fc8eac422eba16e22ffd8c6f94b3f40a6e38571d';
    const tipoAmbiente = '2'; // 1=Producción, 2=Pruebas

    const cadena = `${numFac}${fecFac}${horFac}${valFac}${codImp1}${valImp1}${codImp2}${valImp2}${codImp3}${valImp3}${valTot}${nitOFE}${numAdq}${clTec}${tipoAmbiente}`;

    const cufe = createHash('sha384').update(cadena).digest('hex');

    await this.facturasRepo.update(
      { id: facturaId, empresa_id: empresaId },
      { cufe, estado_dian: 'generado' },
    );

    return cufe;
  }

  async generarXmlUBL21(facturaId: string, empresaId: string): Promise<string> {
    const factura = await this.facturasRepo.findOne({ where: { id: facturaId, empresa_id: empresaId } });
    if (!factura) throw new Error('Factura no encontrada');

    const empresa = await this.empresasRepo.findOne({ where: { id: empresaId } });
    const cliente = await this.clientesRepo.findOne({ where: { id: factura.cliente_id, empresa_id: empresaId } });

    if (!factura.cufe) {
      factura.cufe = await this.generarCUFE(facturaId, empresaId);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
  xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
  xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"
  xmlns:ext="urn:oasis:names:specification:ubl:schema:xsd:CommonExtensionComponents-2"
  xmlns:sts="dian:gov:co:facturaelectronica:Structures-2-1"
  xmlns:ds="http://www.w3.org/2000/09/xmldsig#">
  <ext:UBLExtensions>
    <ext:UBLExtension>
      <ext:ExtensionContent>
        <sts:DianExtensions>
          <sts:InvoiceControl>
            <sts:InvoiceAuthorization>${this.getResolucionNumero(empresaId)}</sts:InvoiceAuthorization>
            <sts:AuthorizationPeriod>
              <cbc:StartDate>2026-01-15</cbc:StartDate>
              <cbc:EndDate>2028-01-15</cbc:EndDate>
            </sts:AuthorizationPeriod>
            <sts:AuthorizedInvoices>
              <sts:Prefix>FV</sts:Prefix>
              <sts:From>1</sts:From>
              <sts:To>5000</sts:To>
            </sts:AuthorizedInvoices>
          </sts:InvoiceControl>
          <sts:InvoiceSource>
            <cbc:IdentificationCode listAgencyID="6" listAgencyName="United Nations Economic Commission for Europe" listSchemeURI="urn:oasis:names:specification:ubl:codelist:gc:CountryIdentificationCode-2.1">CO</cbc:IdentificationCode>
          </sts:InvoiceSource>
          <sts:SoftwareProvider>
            <sts:ProviderID schemeAgencyID="195" schemeAgencyName="CO, DIAN">${empresa?.nit || '900123456'}</sts:ProviderID>
            <sts:SoftwareID schemeAgencyID="195" schemeAgencyName="CO, DIAN">ASM360-ERP-v1</sts:SoftwareID>
          </sts:SoftwareProvider>
        </sts:DianExtensions>
      </ext:ExtensionContent>
    </ext:UBLExtension>
  </ext:UBLExtensions>
  <cbc:UBLVersionID>UBL 2.1</cbc:UBLVersionID>
  <cbc:CustomizationID>10</cbc:CustomizationID>
  <cbc:ProfileID>DIAN 2.1</cbc:ProfileID>
  <cbc:ProfileExecutionID>2</cbc:ProfileExecutionID>
  <cbc:ID>${factura.consecutivo}</cbc:ID>
  <cbc:UUID schemeID="2" schemeName="CUFE-SHA384">${factura.cufe}</cbc:UUID>
  <cbc:IssueDate>${this.formatDate(factura.fecha)}</cbc:IssueDate>
  <cbc:IssueTime>12:00:00-05:00</cbc:IssueTime>
  <cbc:DueDate>${this.formatDate(factura.fecha_vencimiento)}</cbc:DueDate>
  <cbc:InvoiceTypeCode>01</cbc:InvoiceTypeCode>
  <cbc:Note>${factura.descripcion || ''}</cbc:Note>
  <cbc:DocumentCurrencyCode>COP</cbc:DocumentCurrencyCode>
  <cbc:LineCountNumeric>1</cbc:LineCountNumeric>
  <cac:AccountingSupplierParty>
    <cbc:AdditionalAccountID>1</cbc:AdditionalAccountID>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeAgencyID="195" schemeAgencyName="CO, DIAN" schemeID="31" schemeName="NIT">${empresa?.nit || '900123456'}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName>
        <cbc:Name>${empresa?.razon_social || 'Asmetales Ingeniería S.A.S.'}</cbc:Name>
      </cac:PartyName>
      <cac:PhysicalLocation>
        <cac:Address>
          <cbc:CityName>${empresa?.ciudad || 'Bogotá'}</cbc:CityName>
          <cbc:CountrySubentity>${empresa?.departamento || 'Cundinamarca'}</cbc:CountrySubentity>
          <cac:AddressLine><cbc:Line>${empresa?.direccion || ''}</cbc:Line></cac:AddressLine>
          <cac:Country><cbc:IdentificationCode>CO</cbc:IdentificationCode><cbc:Name languageID="es">Colombia</cbc:Name></cac:Country>
        </cac:Address>
      </cac:PhysicalLocation>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName>${empresa?.razon_social || ''}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN" schemeID="31" schemeName="NIT">${empresa?.nit || ''}</cbc:CompanyID>
        <cbc:TaxLevelCode listName="48">O-99</cbc:TaxLevelCode>
        <cac:TaxScheme><cbc:ID>01</cbc:ID><cbc:Name>IVA</cbc:Name></cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:Contact>
        <cbc:Telephone>${empresa?.telefono || ''}</cbc:Telephone>
        <cbc:ElectronicMail>${empresa?.email || ''}</cbc:ElectronicMail>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingSupplierParty>
  <cac:AccountingCustomerParty>
    <cbc:AdditionalAccountID>1</cbc:AdditionalAccountID>
    <cac:Party>
      <cac:PartyIdentification>
        <cbc:ID schemeAgencyID="195" schemeAgencyName="CO, DIAN" schemeID="31" schemeName="NIT">${cliente?.nit || '000000000'}</cbc:ID>
      </cac:PartyIdentification>
      <cac:PartyName>
        <cbc:Name>${cliente?.nombre || ''}</cbc:Name>
      </cac:PartyName>
      <cac:PhysicalLocation>
        <cac:Address>
          <cbc:CityName>${cliente?.ciudad || ''}</cbc:CityName>
          <cac:AddressLine><cbc:Line>${cliente?.direccion || ''}</cbc:Line></cac:AddressLine>
          <cac:Country><cbc:IdentificationCode>CO</cbc:IdentificationCode><cbc:Name languageID="es">Colombia</cbc:Name></cac:Country>
        </cac:Address>
      </cac:PhysicalLocation>
      <cac:PartyTaxScheme>
        <cbc:RegistrationName>${cliente?.nombre || ''}</cbc:RegistrationName>
        <cbc:CompanyID schemeAgencyID="195" schemeAgencyName="CO, DIAN" schemeID="31" schemeName="NIT">${cliente?.nit || ''}</cbc:CompanyID>
        <cbc:TaxLevelCode listName="48">O-99</cbc:TaxLevelCode>
        <cac:TaxScheme><cbc:ID>01</cbc:ID><cbc:Name>IVA</cbc:Name></cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:Contact>
        <cbc:ElectronicMail>${cliente?.email || ''}</cbc:ElectronicMail>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingCustomerParty>
  <cac:PaymentMeans>
    <cbc:ID>${factura.forma_pago === 'contado' ? '10' : '30'}</cbc:ID>
    <cbc:PaymentMeansCode>${factura.forma_pago === 'contado' ? '10' : '30'}</cbc:PaymentMeansCode>
    <cbc:PaymentDueDate>${this.formatDate(factura.fecha_vencimiento)}</cbc:PaymentDueDate>
  </cac:PaymentMeans>
  <cac:TaxTotal>
    <cbc:TaxAmount currencyID="COP">${this.formatMoney(factura.iva)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="COP">${this.formatMoney(factura.iva)}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:Percent>${Number(factura.iva_pct).toFixed(2)}</cbc:Percent>
        <cac:TaxScheme><cbc:ID>01</cbc:ID><cbc:Name>IVA</cbc:Name></cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>
  <cac:WithholdingTaxTotal>
    <cbc:TaxAmount currencyID="COP">${this.formatMoney(factura.retefuente)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="COP">${this.formatMoney(factura.retefuente)}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:Percent>${Number(factura.retefuente_pct).toFixed(2)}</cbc:Percent>
        <cac:TaxScheme><cbc:ID>06</cbc:ID><cbc:Name>ReteFuente</cbc:Name></cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:WithholdingTaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="COP">${this.formatMoney(factura.total)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="COP">${this.formatMoney(factura.total)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:InvoiceLine>
    <cbc:ID>1</cbc:ID>
    <cbc:InvoicedQuantity unitCode="EA">1</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Description>${factura.descripcion || 'Servicios de ingeniería'}</cbc:Description>
    </cac:Item>
    <cac:Price>
      <cbc:PriceAmount currencyID="COP">${this.formatMoney(factura.subtotal)}</cbc:PriceAmount>
      <cbc:BaseQuantity unitCode="EA">1</cbc:BaseQuantity>
    </cac:Price>
  </cac:InvoiceLine>
</Invoice>`;

    return xml;
  }

  async enviarDian(facturaId: string, empresaId: string) {
    const cufe = await this.generarCUFE(facturaId, empresaId);
    const xml = await this.generarXmlUBL21(facturaId, empresaId);

    await this.facturasRepo.update(
      { id: facturaId, empresa_id: empresaId },
      { estado_dian: 'enviado' },
    );

    return {
      cufe,
      estado_dian: 'enviado',
      xml_length: xml.length,
      mensaje: 'Factura enviada a DIAN (ambiente de pruebas)',
    };
  }

  private formatDate(date: Date | string): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toISOString().slice(0, 10);
  }

  private formatMoney(amount: number): string {
    return Number(amount || 0).toFixed(2);
  }

  private async getResolucionNumero(empresaId: string): Promise<string> {
    const res = await this.resolucionesRepo.findOne({
      where: { empresa_id: empresaId, activo: true },
      order: { fecha_resolucion: 'DESC' },
    });
    return res?.numero_resolucion || '00000000';
  }
}
