import { GetStaticProps, NextPage } from 'next';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import i18nextConfig from '../../../next-i18next.config.js';
import { getStaticPaths } from '../../lib/getStatic.js';
import { COMPANY_NAME } from '../../lib/companyConfig';

const namespacesRequired = ['common', 'navbar', 'footer', 'helpUs'];

const HelpUsPage: NextPage = () => {
  const { t } = useTranslation('helpUs');

  return (
    <>
      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--secondary)] font-[Poppins] mb-4">
            {t('pageTitle', { defaultValue: '帮助我们', companyName: COMPANY_NAME })}
          </h1>
          <p className="text-lg md:text-xl text-[var(--accent-gray)] font-[Asap] max-w-3xl mx-auto">
            {t('pageDescription', { defaultValue: '您的支持和参与对我们至关重要。了解如何帮助我们成长和改进。' })}
          </p>
        </div>
      </div>

      <div className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-black font-[Poppins] mb-4">
                {t('feedback.title', { defaultValue: '提供反馈' })}
              </h2>
              <p className="text-gray-700 font-[Asap] mb-4">
                {t('feedback.description', { defaultValue: '您的意见和建议帮助我们改进产品和服务。请与我们分享您的想法。' })}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-black font-[Poppins] mb-4">
                {t('spread.title', { defaultValue: '传播信息' })}
              </h2>
              <p className="text-gray-700 font-[Asap] mb-4">
                {t('spread.description', { defaultValue: '帮助我们扩大影响力。在社交媒体上分享我们的内容,推荐给您的朋友和同事。' })}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-black font-[Poppins] mb-4">
                {t('contribute.title', { defaultValue: '贡献内容' })}
              </h2>
              <p className="text-gray-700 font-[Asap] mb-4">
                {t('contribute.description', { defaultValue: '如果您有技术专长,欢迎为我们的项目贡献代码、文档或其他资源。' })}
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-black font-[Poppins] mb-4">
                {t('partnership.title', { defaultValue: '合作机会' })}
              </h2>
              <p className="text-gray-700 font-[Asap] mb-4">
                {t('partnership.description', { defaultValue: '探索与我们合作的可能性。我们欢迎各种形式的合作关系。' })}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
            <h2 className="text-3xl font-semibold text-black font-[Poppins] mb-6">
              {t('contact.title', { defaultValue: '联系我们' })}
            </h2>
            <p className="text-lg text-gray-700 font-[Asap] mb-8 max-w-2xl mx-auto">
              {t('contact.description', { defaultValue: '如果您有任何问题或想要参与我们的项目,请随时与我们联系。' })}
            </p>
            <Link
              href="/contact"
              className="inline-block bg-[var(--primary)] text-white px-8 py-3 rounded-lg font-[Poppins] font-medium hover:bg-[var(--secondary)] transition-colors duration-300"
            >
              {t('contact.button', { defaultValue: '联系我们' })}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

const getStaticProps: GetStaticProps<{ isNewsEnabled: boolean }, { locale: string }> = async (context) => {
  const locale = context.params?.locale || i18nextConfig.i18n.defaultLocale;

  try {
    const allTranslations = await serverSideTranslations(locale, namespacesRequired);
    return {
      props: {
        isNewsEnabled: process.env.PLASMIC_CMS_ID !== 'ignore',
        ...allTranslations,
      },
    };
  } catch (error) {
    console.error(`Error loading translations for locale ${locale}:`, error);
    return {
      props: {
        isNewsEnabled: false,
      },
    };
  }
};

export { getStaticPaths, getStaticProps };
export default HelpUsPage;
