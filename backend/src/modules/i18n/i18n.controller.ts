import { Controller, Get, Param, Query } from '@nestjs/common';
import { SkipThrottle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { I18nService } from './i18n.service';

@SkipThrottle()
@Public()
@Controller('i18n')
export class I18nController {
  constructor(private readonly i18nService: I18nService) {}

  @Get('locales')
  getLocales() {
    return this.i18nService.getLocales();
  }

  @Get(':locale')
  getTranslations(@Param('locale') locale: string) {
    const resolved = this.i18nService.resolveLocale(locale);
    return {
      locale: resolved,
      translations: this.i18nService.getTranslations(resolved),
    };
  }

  @Get(':locale/:section')
  getSection(
    @Param('locale') locale: string,
    @Param('section') section: string,
  ) {
    const resolved = this.i18nService.resolveLocale(locale);
    return {
      locale: resolved,
      section,
      data: this.i18nService.getSection(resolved, section),
    };
  }

  @Get(':locale/translate')
  translate(
    @Param('locale') locale: string,
    @Query('key') key: string,
  ) {
    if (!key) return { error: 'key query param required' };
    const resolved = this.i18nService.resolveLocale(locale);
    return {
      locale: resolved,
      key,
      value: this.i18nService.translate(resolved, key),
    };
  }
}
