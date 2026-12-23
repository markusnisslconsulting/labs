import { Link } from "react-router";
import { Button } from "@markusnisslconsulting/ui/components/Button";
import { PageHeader } from "@markusnisslconsulting/ui/components/PageHeader";
import { Stack } from "@markusnisslconsulting/ui/components/Stack";
import { useSiteStrings } from "../i18n/SiteStrings";

export function NotFoundPage() {
  const { strings } = useSiteStrings();
  return (
    <Stack gap="lg" align="start" className="page">
      <PageHeader
        className="mn-header"
        title={strings.notFound}
        description={strings.notFoundDescription}
      />
      <Button renderAs={<Link to="/" />}>{strings.backToCatalog}</Button>
    </Stack>
  );
}
